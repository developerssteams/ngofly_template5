import { useSyncExternalStore } from "react";

const KEY = "ngo_donor";
let donor = null;
try {
  donor = JSON.parse(sessionStorage.getItem(KEY));
} catch (e) {
  donor = null;
}
const subs = new Set();
const emit = () => subs.forEach((f) => f());

export const getDonor = () => donor;

export function setDonor(d) {
  donor = d;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(d));
  } catch (e) {}
  emit();
}

export function clearDonor() {
  donor = null;
  try {
    sessionStorage.removeItem(KEY);
  } catch (e) {}
  emit();
}

export function useDonor() {
  return useSyncExternalStore((cb) => {
    subs.add(cb);
    return () => subs.delete(cb);
  }, getDonor);
}
