// Firebase layer: sign-in and the cloud copy of a player's save. No page code in here.
// `npm run build:firebase` bundles this with the SDK into firebase.bundle.js, which the game loads on demand.
import { initializeApp } from "firebase/app";
import {
  getAuth, onAuthStateChanged, signOut, deleteUser, connectAuthEmulator, signInAnonymously, signInWithCredential,
  GoogleAuthProvider, signInWithPopup, linkWithPopup,
  EmailAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, linkWithCredential, sendPasswordResetEmail,
  PhoneAuthProvider, RecaptchaVerifier, signInWithPhoneNumber, linkWithPhoneNumber
} from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore/lite";
import config from "./firebase-config.js";

const { phone, emulator, ...options } = config;
const app = initializeApp(options), auth = getAuth(app), db = getFirestore(app);
if (emulator) { connectAuthEmulator(auth, emulator, { disableWarnings: true }); auth.settings.appVerificationDisabledForTesting = true; } // local testing only
auth.useDeviceLanguage();
const google = new GoogleAuthProvider(); google.setCustomParameters({ prompt: "select_account" });
const guest = () => auth.currentUser?.isAnonymous ? auth.currentUser : null;
const TAKEN = ["auth/credential-already-in-use", "auth/email-already-in-use", "auth/account-exists-with-different-credential"];

export const phoneReady = !!phone;
export const watchUser = fn => onAuthStateChanged(auth, fn);
export const currentUser = () => auth.currentUser;
export const logOut = () => signOut(auth);
export const signInGuest = () => signInAnonymously(auth);
export const signInEmail = (email, password) => signInWithEmailAndPassword(auth, email, password);
export const resetPassword = email => sendPasswordResetEmail(auth, email);

/* A guest who signs up keeps the same account, so nothing is lost. If that Google account or
   phone number already has its own account, switch to that one instead. */
async function upgrade(link, plain, provider) {
  if (!guest()) return plain();
  try { return await link(guest()); }
  catch (e) { const c = provider && TAKEN.includes(e.code) && provider.credentialFromError(e); if (c) return signInWithCredential(auth, c); throw e; }
}
export const signInGoogle = () => upgrade(u => linkWithPopup(u, google), () => signInWithPopup(auth, google), GoogleAuthProvider);
export const signUpEmail = (email, password) => upgrade(u => linkWithCredential(u, EmailAuthProvider.credential(email, password)), () => createUserWithEmailAndPassword(auth, email, password));

let robot = null, pending = null;
export async function textCode(number, holder) {        // holder: an element for Google's invisible robot check
  robot?.clear(); holder.replaceChildren(holder.ownerDocument.createElement("div")); robot = new RecaptchaVerifier(auth, holder.firstChild, { size: "invisible" });
  pending = guest() ? await linkWithPhoneNumber(guest(), number, robot) : await signInWithPhoneNumber(auth, number, robot);
}
export async function enterCode(code) {
  try { await pending.confirm(code); }
  catch (e) { const c = TAKEN.includes(e.code) && PhoneAuthProvider.credentialFromError(e); if (!c) throw e; await signInWithCredential(auth, c); }
}

/* ---- saves: one document per player at /saves/{uid} ---- */
const ref = uid => doc(db, "saves", uid);
export const saveGame = (uid, json) => setDoc(ref(uid), { json, at: serverTimestamp() });
export async function loadGame(uid) { const d = await getDoc(ref(uid)); return d.exists() ? d.data().json : null; }

/* Firebase only deletes an account soon after a sign-in, so check that before erasing anything. */
export async function deleteAccount() {
  const u = auth.currentUser;
  if (!u.isAnonymous && Date.now() - Date.parse(u.metadata.lastSignInTime) > 4 * 60000) throw Object.assign(new Error("old sign-in"), { code: "auth/requires-recent-login" });
  await deleteDoc(ref(u.uid)); await deleteUser(u);
}
