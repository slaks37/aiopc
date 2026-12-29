"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Printer,
  RotateCcw,
} from "lucide-react";
import { score, valid, type Answers } from "@/lib/score";
import type { Catalog } from "@/lib/catalog";
import { event } from "./Tracking";
import { Curriculum, OpportunityView, Facts } from "./Explore";
const key = "opc.quiz";
type State = {
  a: Answers;
  i: number;
  id: string;
  done: boolean;
  version: number;
};
function fresh(data: Catalog) {
  return {
    a: data.questions.map(() => [] as number[]),
    i: 0,
    id: crypto.randomUUID(),
    done: false,
    version: data.rules[0].version,
  };
}
function save(s: State) {
  sessionStorage.setItem(key, JSON.stringify(s));
}
export function Assessment({
  data,
  result = false,
}: {
  data: Catalog;
  result?: boolean;
}) {
  const router = useRouter();
  const [state, update] = useState<State>(),
    heading = useRef<HTMLHeadingElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    let s = fresh(data);
    try {
      const previous = JSON.parse(sessionStorage.getItem(key) || "null");
      if (previous?.version === s.version) s = previous;
    } catch {}
    const p = new URLSearchParams(location.search),
      n = Number(p.get("start"));
    if (!result && (p.has("new") || p.has("start"))) {
      s = fresh(data);
      if (p.has("start") && Number.isInteger(n) && n >= 0 && n < 6) {
        s.i = 1;
        s.a[0] = [[0, 1, 3, 5, 6, 7][n]];
        if (n === 4) s.a[4] = [1];
        if (n === 5) s.a[12] = [0];
      }
      history.replaceState(null, "", "/assessment");
    }
    if (!result) {
      s.done = false;
      save(s);
      event("assessment_started");
    } else if (valid(s.a, data)) event("assessment_result_viewed");
    update(s);
    function abandon() {
      const current = JSON.parse(sessionStorage.getItem(key) || "null");
      if (!result && !current?.done) event("assessment_abandoned");
    }
    window.addEventListener("pagehide", abandon);
    return () => window.removeEventListener("pagehide", abandon);
  }, [data, result]);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [state?.i]);
  if (!state)
    return (
      <div className="wrap short" role="status">
        Menyiapkan tes potensi…
      </div>
    );
  const { a, i } = state;
  if (result)
    return valid(a, data) ? (
      <Report state={state} data={data} />
    ) : (
      <div className="wrap space">
        <h1>Hasilmu belum tersedia.</h1>
        <p>Lengkapi 14 pertanyaan di tab ini untuk melihat laporan pribadi.</p>
        <a href="/assessment" className="btn">
          Buka tes potensi
        </a>
      </div>
    );
  const q = data.questions[i];
  function change(s: State) {
    save(s);
    update(s);
  }
  function choose(n: number) {
    const next = a.slice(),
      exclusive = i === 2 ? 8 : i === 5 ? 11 : -1;
    next[i] =
      q.max === 1 || n === exclusive
        ? [n]
        : a[i].includes(n)
          ? a[i].filter((x) => x !== n)
          : [...a[i].filter((x) => x !== exclusive), n];
    change({ ...state!, a: next });
  }
  function proceed() {
    if (!a[i].length) return;
    event("assessment_step_completed");
    if (i < 13) {
      change({ ...state!, i: i + 1 });
      return;
    }
    if (!valid(a, data)) {
      change({
        ...state!,
        i: Math.max(
          0,
          a.findIndex((x) => !x.length),
        ),
      });
      return;
    }
    save({ ...state!, done: true, id: crypto.randomUUID() });
    event("assessment_completed");
    event("track_recommended");
    router.push("/assessment/result");
  }
  return (
    <section className="quiz wrap narrow short">
      <div className="inlineRow">
        <b>Tes Potensi · {i + 1} / 14</b>
        <button
          className="link !mt-0"
          onClick={() => {
            if (confirm("Hapus jawaban sesi ini dan mulai lagi?"))
              change(fresh(data));
          }}
        >
          <RotateCcw />
          Ulangi
        </button>
      </div>
      <progress aria-label="Progres tes" max="14" value={i + 1} />
      <motion.div
        key={i}
        initial={reduced ? false : { opacity: 0.6, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
      >
        <h1 tabIndex={-1} ref={heading}>
          {q.title}
        </h1>
        <p>
          {i === 1 && a[0].length > 0 && (
            <span className="block mb-2 text-sm">
              Kondisi awal · {data.questions[0].options[a[0][0]]}. Gunakan
              Kembali untuk mengubahnya.
            </span>
          )}
          {q.max === 1
            ? "Pilih satu jawaban."
            : q.max === 3
              ? "Pilih hingga tiga jawaban."
              : "Pilih semua yang sesuai."}
        </p>
        <div className="answers" role="group" aria-label={q.title}>
          {q.options.map((o, n) => (
            <button
              type="button"
              key={n}
              aria-pressed={a[i].includes(n)}
              disabled={
                !a[i].includes(n) &&
                a[i].length >= q.max &&
                q.max > 1 &&
                !(i === 2 && n === 8)
              }
              onClick={() => choose(n)}
            >
              <span>{a[i].includes(n) ? <Check size={17} /> : null}</span>
              {o}
            </button>
          ))}
        </div>
      </motion.div>
      <div className="inlineRow mt-8">
        <button
          className="btn outline"
          disabled={!i}
          onClick={() => change({ ...state, i: i - 1 })}
        >
          <ArrowLeft />
          Kembali
        </button>
        <button className="btn" onClick={proceed} disabled={!a[i].length}>
          {i === 13 ? "Lihat hasil" : "Lanjut"} <ArrowRight />
        </button>
      </div>
      <p className="hint">
        Jawaban tetap di tab ini selama sesi berlangsung. Hasil bisa dibaca
        tanpa mengisi data kontak.{" "}
        <a className="underline" href="/privacy" target="_blank">
          Privasi
        </a>
      </p>
    </section>
  );
}
function Report({ state, data }: { state: State; data: Catalog }) {
  const r = score(state.a, data),
    profile = data.archetypes[r.archetype],
    track = data.tracks[r.track],
    report = useRef<HTMLDivElement>(null);
  function download() {
    const clone = report.current!.cloneNode(true) as HTMLElement;
    clone
      .querySelectorAll(".actions,button,.noprint")
      .forEach((e) => e.remove());
    clone.querySelectorAll("details").forEach((e) => (e.open = true));
    clone.querySelectorAll("img").forEach((e) => e.remove());
    const blob = new Blob(
      [
        '<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Laporan MAXY AI OPC</title><style>body{max-width:760px;margin:auto;padding:24px;font:17px/1.6 system-ui}h1,h2,h3{line-height:1.2}h2,dt{color:#b33b00}dt,summary{font-weight:bold}article,details{border-top:1px solid #ddd;padding:15px 0}svg{display:none}</style>' +
          clone.innerHTML +
          "</html>",
      ],
      { type: "text/html" },
    );
    const url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = "Potensi-Bisnis-MAXY.html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    event("report_downloaded");
  }
  return (
    <div ref={report}>
      <section className={r.track ? "purple" : "warm"}>
        <div className="wrap short pair">
          <div>
            <div className="label">Kenali Potensi Bisnismu · MAXY AI OPC</div>
            <h1>{profile.title}</h1>
            <p className="lead">{profile.body}</p>
            <h3>{r.both ? "Dua jalur sama menariknya" : track.title}</h3>
            <p>
              {r.both
                ? "Jalur fisik cocok untuk menguji barang bersama pemasok. Jalur digital memberi ruang untuk menguji prototipe langsung dengan pengguna. Coba satu dari masing-masing."
                : "Minat dan pengalamanmu lebih dekat dengan jalur ini. " +
                  track.body}
            </p>
            <div className="actions">
              <a
                href={"/registration?track=" + (r.both ? 2 : r.track)}
                className="btn"
              >
                Mulai Perjalanan Bisnismu <ArrowRight />
              </a>
              <a href="#kurikulum" className="btn outline">
                Lihat Jalur Belajarku
              </a>
            </div>
          </div>
          <img
            src={"/art/desks" + r.track + ".webp"}
            className="blend picture"
            alt={track.title}
          />
        </div>
      </section>
      <div className="wrap short">
        <div className="pair top">
          <div>
            <h3>Bekal dan tujuanmu</h3>
            <Facts
              list={[
                ["Tujuan", r.purpose],
                ["Kekuatan", r.strength],
                ["Target 90 hari", r.goal],
                ["Hal yang bisa dilatih", r.support.join(" ")],
                ["Perangkat dan waktu", r.tools.join(" ")],
              ]}
            />
          </div>
          <div className="paper">
            <h3>Kesiapan saat ini</h3>
            <Facts list={Object.entries(r.levels)} />
            <p>
              Urutan tahap dari awal hingga berkembang adalah Foundation,
              Starter, Emerging, dan Growing.
            </p>
          </div>
        </div>
        <details className="row mt-8">
          <summary>Mengapa rekomendasi ini?</summary>
          <p>
            Indeks kecocokan fisik {r.physical} dan digital {r.digital} dari
            100. Ini panduan eksplorasi, bukan tes ilmiah atau peluang sukses.
            Rata-rata pilihan per kelompok dikalikan bobot di bawah. Selisih
            hingga {data.rules[0].tie} poin menampilkan kedua jalur.
          </p>
          {r.reasons.map((t) => (
            <p key={t.label}>
              {t.label} · bobot {t.weight}% · fisik {Math.round(t.points)} /
              digital {Math.round(100 - t.points)}
            </p>
          ))}
        </details>
        <h2 className="mt-16 mb-9">Tiga peluang untuk diuji.</h2>
        <div className="catalog">
          {r.choices.map((o) => (
            <OpportunityView
              o={o}
              key={o.title}
              why={
                (state.a[5].includes(o.interest)
                  ? "Sesuai industri pilihanmu. "
                  : "Contoh untuk menjajaki jalur " +
                    (o.track ? "digital. " : "fisik. ")) +
                "Bisa diuji dengan " +
                o.device.toLowerCase() +
                " dan model " +
                o.model.toLowerCase() +
                "."
              }
            />
          ))}
        </div>
      </div>
      <section className="warm">
        <div className="wrap short split">
          <h2>Tujuh hari pertamamu.</h2>
          <div className="rows">
            {r.plan.map((p, i) => (
              <p key={i}>
                <b>Hari {i + 1}</b> · {p}
              </p>
            ))}
          </div>
        </div>
      </section>
      <Curriculum
        data={data}
        track={r.both ? undefined : r.track}
        focus={r.focus}
      />
      <div className="wrap actions pb-14">
        <button className="btn" onClick={download}>
          <Download />
          Simpan laporan
        </button>
        <button
          className="btn outline"
          onClick={() => {
            event("report_downloaded");
            window.print();
          }}
        >
          <Printer />
          Cetak / PDF
        </button>
        <a className="btn outline" href="/registration?kind=konsultasi">
          Minta konsultasi
        </a>
        <a className="link" href="/assessment">
          Ubah jawaban
        </a>
        <a className="link" href="/assessment?new=1">
          Tes ulang
        </a>
        <a className="link" href={data.tracks[1 - r.track].href}>
          Jelajahi jalur lain
        </a>
      </div>
    </div>
  );
}
