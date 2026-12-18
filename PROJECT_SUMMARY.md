# social-safe-chat: project understanding

This document describes the repository at [`45873c1688ca`](https://github.com/ANTOJERRIN/social-safe-chat/tree/45873c1688ca39d9fc1b85492161a7bd85ca11d6). It is a source review inspired by the evidence-first approach in [REA](https://github.com/ANTOJERRIN/Reverse-engineer); the REA tool was not run. It describes the code inspected, not a live deployment or a complete audit.

## Problem and purpose

Guide a user through drafting a cyberbullying report and finding a university website.

## Stack and responsibilities

- **Frontend:** React, TypeScript, Vite, shadcn-ui and Tailwind.
- **Backend:** No backend or report-submission service identified.
- **Data and database:** No database identified; conversation is held in React component state.

## Main workflow

Choose a platform → describe incident → identify person involved → choose a university → review the conversation and visit the university website to contact it directly.

## Limits and open questions

The chat is a local draft and does not submit a report; it is not evidence of a live AI model, reporting integration or persistent storage.

Further investigation should trace additional paths and run relevant checks before treating this overview as exhaustive or relying on deployment behavior.

## Evidence inspected

- [`src/components/ChatBot.tsx`](https://github.com/ANTOJERRIN/social-safe-chat/blob/45873c1688ca39d9fc1b85492161a7bd85ca11d6/src/components/ChatBot.tsx)
- [`src/pages/Index.tsx`](https://github.com/ANTOJERRIN/social-safe-chat/blob/45873c1688ca39d9fc1b85492161a7bd85ca11d6/src/pages/Index.tsx)
- [`README.md`](https://github.com/ANTOJERRIN/social-safe-chat/blob/45873c1688ca39d9fc1b85492161a7bd85ca11d6/README.md)
