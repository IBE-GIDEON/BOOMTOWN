"use server";

import { redirect } from "next/navigation";

const whatsappNumber = "2348094000060";

function readField(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export async function requestReservation(formData: FormData) {
  const name = readField(formData.get("name"));
  const phone = readField(formData.get("phone"));
  const date = readField(formData.get("date"));
  const time = readField(formData.get("time"));
  const guests = readField(formData.get("guests"));
  const occasion = readField(formData.get("occasion"));
  const note = readField(formData.get("note"));

  const lines = [
    "Hello BoomTown, I would like to reserve a table.",
    name ? `Name: ${name}` : "",
    phone ? `Phone: ${phone}` : "",
    date ? `Date: ${date}` : "",
    time ? `Time: ${time}` : "",
    guests ? `Guests: ${guests}` : "",
    occasion ? `Occasion: ${occasion}` : "",
    note ? `Note: ${note}` : "",
  ].filter(Boolean);

  redirect(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
  );
}
