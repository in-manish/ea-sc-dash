# SnapCardLogin

EA organizer / staff login with SnapCard (single sign-in). Route `/login-snapcard`, linked from `/login`.

1. SnapCard `POST /user/request_otp/` → `POST /user/login/` (SC base URL of the chosen env) → SnapCard token.
2. EA `POST /evc/auth/session/` with header `SC-Token` → EA session token (1 day).
3. EA `GET /evc/me/staff/` with `EA-TOKEN` → staff user (same shape as `/organizers/signin/`); 403 = not EA staff.
4. `login(user, eaToken)`: every EA call then sends `Authorization: Token <session token>`; EA `CustomAuth` accepts it.
5. Logout also calls EA `POST /evc/auth/logout/` (`AuthContext`).
6. The EA session lasts 1 day. `user.snapcard = { token, expires_at }` is saved at login;
   `useEASessionRefresh` (run by `AuthContext`) swaps the SnapCard token for a new EA token 15 min
   before expiry and when the tab becomes visible again. SnapCard says 401 → logout; network error →
   retry every minute.

LOCAL: EA / SnapCard URLs come from the per-project overrides set on `/login-local`
(projection stack: EA `http://reconnect.localhost:8100`, SnapCard `http://localhost:8110`).
