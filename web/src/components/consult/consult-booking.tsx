"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioCardGroup, RadioCard } from "@/components/ui/radio-card";
import { DoctorCard } from "@/components/site/doctor-card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Video, Phone, MessageSquare } from "lucide-react";
import type { Doctor } from "@/lib/data/doctors";
import { track } from "@/components/site/analytics";

const SLOTS = [
  "Today · 4:30 PM",
  "Today · 7:00 PM",
  "Tomorrow · 11:00 AM",
  "Tomorrow · 6:30 PM",
];

export function ConsultBooking({ doctors }: { doctors: Doctor[] }) {
  const [channel, setChannel] = useState<"video" | "voice" | "chat">("video");
  const [language, setLanguage] = useState<"english" | "hindi">("english");
  const [doctor, setDoctor] = useState(doctors[0]?.id ?? "");
  const [slot, setSlot] = useState(SLOTS[0]);
  const [consented, setConsented] = useState(false);
  const [booked, setBooked] = useState(false);

  function bookConsult() {
    setBooked(true);
    track("consult_booked", { channel, language, doctor, slot });
  }

  if (booked) {
    return (
      <div className="container-page py-12">
        <Badge variant="verified" className="mb-3">
          <ShieldCheck className="h-3 w-3" /> Booked
        </Badge>
        <h1 className="text-h1">Your consult is booked.</h1>
        <p className="mt-3 text-body-lg text-neutral-700">
          {SLOTS.includes(slot) ? slot : ""} · {channel} · {language}.
          We'll send a one-tap WhatsApp link 5 minutes before.
        </p>
      </div>
    );
  }

  const selectedDoctor = doctors.find((d) => d.id === doctor) ?? doctors[0];

  return (
    <div className="container-page py-10 md:py-16">
      <h1 className="text-h1">Free doctor consult</h1>
      <p className="mt-3 max-w-prose text-body-lg text-neutral-700">
        15 minutes. Video, voice, or chat. They'll confirm the protocol — or send you somewhere better.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-[3fr_2fr]">
        <div className="space-y-6">
          <fieldset className="rounded-lg bg-neutral-0 p-5 shadow-elev-1">
            <legend className="text-h5 text-neutral-900">Channel</legend>
            <RadioCardGroup
              value={channel}
              onValueChange={(v) => setChannel(v as typeof channel)}
              className="mt-3 grid gap-2 sm:grid-cols-3"
            >
              <RadioCard
                value="video"
                label={
                  <span className="inline-flex items-center gap-2">
                    <Video className="h-4 w-4" /> Video
                  </span>
                }
                description="Default for first consult"
              />
              <RadioCard
                value="voice"
                label={
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Voice
                  </span>
                }
                description="No camera"
              />
              <RadioCard
                value="chat"
                label={
                  <span className="inline-flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" /> Text chat
                  </span>
                }
                description="Follow-ups only"
              />
            </RadioCardGroup>
          </fieldset>

          <fieldset className="rounded-lg bg-neutral-0 p-5 shadow-elev-1">
            <legend className="text-h5 text-neutral-900">Language</legend>
            <RadioCardGroup
              value={language}
              onValueChange={(v) => setLanguage(v as typeof language)}
              className="mt-3 grid gap-2 sm:grid-cols-2"
            >
              <RadioCard value="english" label="English" />
              <RadioCard value="hindi" label="हिंदी" />
            </RadioCardGroup>
          </fieldset>

          <fieldset className="rounded-lg bg-neutral-0 p-5 shadow-elev-1">
            <legend className="text-h5 text-neutral-900">Doctor</legend>
            <RadioCardGroup
              value={doctor}
              onValueChange={setDoctor}
              className="mt-3 space-y-2"
            >
              {doctors.map((d) => (
                <RadioCard
                  key={d.id}
                  value={d.id}
                  label={d.name}
                  description={`${d.qualifications} · Reg. ${d.regNumber} · ${d.languages.join(", ")}`}
                />
              ))}
            </RadioCardGroup>
          </fieldset>

          <fieldset className="rounded-lg bg-neutral-0 p-5 shadow-elev-1">
            <legend className="text-h5 text-neutral-900">Slot</legend>
            <RadioCardGroup
              value={slot}
              onValueChange={setSlot}
              className="mt-3 grid gap-2 sm:grid-cols-2"
            >
              {SLOTS.map((s) => (
                <RadioCard key={s} value={s} label={s} />
              ))}
            </RadioCardGroup>
          </fieldset>

          <div className="rounded-lg bg-primary-50 p-5">
            <h2 className="text-h5 text-neutral-900">Telemedicine consent</h2>
            <p className="mt-2 text-sm text-neutral-700">
              Per the Telemedicine Practice Guidelines 2020 and DPDP Act 2023: I consent to a remote consultation with a Registered Medical Practitioner. I understand that the doctor may decline to prescribe and may refer me for in-person care.
            </p>
            <label className="mt-3 flex items-start gap-2 text-sm text-neutral-800">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded-sm border-neutral-400 text-primary-600 focus:ring-primary-300"
                checked={consented}
                onChange={(e) => setConsented(e.target.checked)}
              />
              <span>I consent to the telemedicine and DPDP terms.</span>
            </label>
          </div>

          <div className="flex justify-end">
            <Button variant="primary" size="lg" disabled={!consented} onClick={bookConsult}>
              Confirm — {slot}
            </Button>
          </div>
        </div>

        <aside className="space-y-3 md:sticky md:top-24">
          {selectedDoctor && <DoctorCard doctor={selectedDoctor} large />}
        </aside>
      </div>
    </div>
  );
}
