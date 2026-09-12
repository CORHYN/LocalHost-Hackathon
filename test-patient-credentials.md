# Test Patient Credentials

Generated during backend testing. These are the two patients currently in the
`PsyhiOOO` MongoDB database. Use these to log in to the patients frontend once
it's wired up to the backend.

| Name | Email | Password |
|---|---|---|
| Alex Turner | alex.turner@example.com | wcke-dvjy-28mk |
| Maria Gomez | maria.gomez@example.com | 8fpg-9dy3-rzv2 |
| John the Cabal | john@email.com | sf5x-cmsp-3h8b |

**Note:** passwords are hashed in the database — this file is the only place
the plaintext values exist. If lost, there's no reset flow yet; you'd need to
create a new patient via `POST /patients` to get a fresh password.

Don't commit this file if you put this project under git.
