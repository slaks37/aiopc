"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { lead, choices, type Lead } from "@/lib/forms";
import { event } from "./Tracking";
import { useState, useEffect, useRef } from "react";
import { valid } from "@/lib/score";
import type { Catalog } from "@/lib/catalog";
export function Form({
  partner,
  data,
  local,
  initial,
  kind,
}: {
  partner: boolean;
  data: Catalog;
  local: boolean;
  initial: number;
  kind: Lead["kind"];
}) {
  const router = useRouter();
  const [msg, set] = useState(""),
    [hasResult, attach] = useState(false),
    started = useRef(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Lead>({
    resolver: zodResolver(lead),
    defaultValues: {
      kind,
      track: choices.track[initial] || "",
      format: partner ? "Diskusi kerja sama" : "",
      website: "",
      privacy: false,
      marketing: false,
    },
  });
  useEffect(() => {
    const quiz = JSON.parse(sessionStorage.getItem("opc.quiz") || "null");
    attach(!partner && quiz?.done && valid(quiz.a, data));
  }, [partner, data]);
  const fields = {
    name: "Nama lengkap",
    email: "Email",
    phone: "Nomor WhatsApp",
    city: "Kota / Kabupaten",
    status: partner ? "Nama organisasi" : "Status saat ini",
    track: "Pilihan jalur bisnis",
    format: "Format pembelajaran",
    goal: partner ? "Rencana kerja sama" : "Tujuan mengikuti program",
    referral: "Tahu dari mana?",
  };
  const options: Record<string, string[]> = {
    ...choices,
    format: [...data.schedules.map((s) => s.title), "Belum yakin"],
  };
  async function send(body: Lead) {
    set("");
    try {
      if ((document.getElementById("attach") as HTMLInputElement)?.checked) {
        const { a, id, version } = JSON.parse(
          sessionStorage.getItem("opc.quiz")!,
        );
        body.result = { a, id, version };
      }
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        set((await res.json()).error);
        return;
      }
      event(
        partner
          ? "partnership_inquiry"
          : kind === "konsultasi"
            ? "consultation_requested"
            : "registration_completed",
      );
      sessionStorage.setItem("opc.receipt", JSON.stringify({ local, partner }));
      router.push("/registration/success");
    } catch {
      set("Belum ada konfirmasi penyimpanan. Coba lagi nanti.");
    }
  }
  return (
    <section className="wrap space split">
      <div>
        <div className="label">MAXY AI OPC 2027</div>
        <h1>
          {partner
            ? "Bangun kemitraan bersama MAXY."
            : kind === "beasiswa"
              ? "Minat beasiswa."
              : kind === "konsultasi"
                ? "Minta konsultasi."
                : "Daftar minat."}
        </h1>
        <p>
          {partner
            ? "Ceritakan kebutuhan institusi atau peluang produk yang ingin kamu diskusikan."
            : kind === "beasiswa"
              ? data.scholarships[0]?.body
              : "Sampaikan tujuanmu agar tim MAXY dapat menindaklanjuti minatmu. Pengisian formulir belum mengikatmu pada kelas atau pembayaran."}
        </p>
        {local && (
          <p className="paper !p-4">
            <b>Mode uji lokal</b>
            <br />
            Gunakan data contoh. Data hanya disimpan di komputer ini dan tidak
            dikirim ke MAXY.
          </p>
        )}
      </div>
      {data.settings[0].enrollment === "closed" && !partner ? (
        <p>Formulir minat sedang ditutup.</p>
      ) : (
        <form
          noValidate
          onFocus={() => {
            if (!started.current && !partner) {
              event("registration_started");
              started.current = true;
            }
          }}
          onSubmit={handleSubmit(send)}
          className="formgrid"
        >
          {partner && (
            <label className="full">
              Jenis kemitraan
              <select {...register("kind")}>
                <option value="industri">Industri dan pemasok</option>
                <option value="institusi">Program institusi</option>
              </select>
            </label>
          )}
          {(Object.keys(fields) as (keyof typeof fields)[]).map((k) => {
            if (partner && k === "format") return null;
            const list = k === "status" && partner ? undefined : options[k];
            const props = {
              ...register(k),
              "aria-invalid": !!errors[k],
              "aria-describedby": k + "-error",
            };
            return (
              <label key={k} className={k === "goal" ? "full" : ""}>
                {fields[k]}
                {list ? (
                  <select {...props}>
                    <option value="">Pilih</option>
                    {list.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={
                      k === "email" ? "email" : k === "phone" ? "tel" : "text"
                    }
                    maxLength={120}
                    {...props}
                  />
                )}
                <span id={k + "-error"} className="error">
                  {errors[k]?.message}
                </span>
              </label>
            );
          })}
          <input
            hidden
            tabIndex={-1}
            autoComplete="off"
            aria-label="Kosongkan kolom ini"
            {...register("website")}
          />
          {hasResult && (
            <label className="check full">
              <input id="attach" type="checkbox" />
              Sertakan ID, profil, dan jalur hasil tes. Jawaban dikirim untuk
              verifikasi skor dan tidak disimpan.
            </label>
          )}
          <div className="full">
            <label className="check">
              <input type="checkbox" {...register("privacy")} />
              <span>
                Saya setuju data diproses untuk menindaklanjuti permintaan ini
                sesuai{" "}
                <a target="_blank" className="underline" href="/privacy">
                  kebijakan privasi
                </a>
                .
              </span>
            </label>
            <span className="error">{errors.privacy?.message}</span>
          </div>
          <label className="check full">
            <input type="checkbox" {...register("marketing")} />
            Saya ingin menerima informasi dan promosi MAXY (opsional).
          </label>
          {msg && (
            <div role="alert" className="full">
              {msg}
            </div>
          )}
          <button className="btn full" disabled={isSubmitting}>
            {isSubmitting
              ? "Menyimpan…"
              : partner
                ? "Kirim permintaan"
                : "Kirim minat"}
          </button>
        </form>
      )}
    </section>
  );
}
export function Success() {
  const [receipt, set] = useState<{ local: boolean; partner: boolean } | null>(
    null,
  );
  useEffect(
    () => set(JSON.parse(sessionStorage.getItem("opc.receipt") || "null")),
    [],
  );
  return (
    <div className="wrap narrow space">
      <h1>{receipt ? "Data berhasil disimpan." : "Status pendaftaran"}</h1>
      <p>
        {!receipt
          ? "Tidak ada konfirmasi pada tab ini."
          : receipt.local
            ? "Mode uji lokal. Data tersimpan di komputer ini saja."
            : receipt.partner
              ? "Permintaan diskusimu sudah tercatat."
              : "Minatmu sudah tercatat. Ini belum merupakan konfirmasi kursi kelas."}
      </p>
      <a className="btn" href="/">
        Kembali ke beranda
      </a>
    </div>
  );
}
