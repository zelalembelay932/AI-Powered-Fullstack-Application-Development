# Milestones 2 and 3 - Team Task Guide

Task names and IDs come from the [Master Task List](https://github.com/Evangadi-Academy/ai-powered-forum-project/blob/main/tasks/MASTER_TASK_LIST.md).
The paths below are relative to the `AI-Powered-Evangadi-Forum` project directory.

## How to use this guide

1. Claim one task before starting work and add the task ID to the Pull Request title or description.
2. Work only in the task's listed source files unless a shared file change is necessary.
3. Coordinate shared-file changes before editing; never copy another member's task into a different task.
4. Follow the existing Express, React, validation, and service patterns.
5. Run the relevant backend and frontend checks described in each task.
6. Keep API field names, route parameters, HTTP status codes, and response shapes consistent with the existing code.

## Conflict-prevention rules

- **Question routes:** several question tasks share `question.routes.js`. Add or update only the route assigned to the task and preserve routes owned by others.
- **Question controller/service/validation:** different tasks also share these files. Edit only the corresponding exported function and add imports through a single, reviewed change when needed.
- **RAG routes/controller/service:** one team member should coordinate route registration and controller exports for T-22 through T-24 to avoid duplicate route definitions.
- **Frontend routing:** `App.jsx` is shared by the layout and RAG work. Add only route entries or imports assigned to the task; do not restructure existing routes.
- **Layout and navigation:** layout work can affect every page. Preserve the `Layout` outlet, protected routes, and existing navigation APIs.
- **CSS:** use each page or component's existing module. Do not add global selectors that change unrelated pages.
- **Database:** use `backend/db/schema.sql` for a fresh database and `backend/db/migrations/001-rag-documents.sql` for an existing database. Do not create overlapping table definitions.
- **Authentication:** use `authenticateUser` for protected endpoints. Do not change JWT or authentication middleware as part of these tasks.
- **Tests:** add focused tests for the behavior being implemented; do not rewrite or weaken existing tests.

## Milestone 2: Questions and Answers

### Backend

#### T-09 - Create Question and Auto-Embed

**What to do**

Create an authenticated endpoint that accepts a question title and content, stores the question, generates a vector embedding from the question text, and stores that embedding.

**How to implement it**

- Use `POST /api/questions` from `question.routes.js`.
- Keep authentication before validation and controller execution.
- Validate `title` as a 5-255 character string and `content` as at least 10 characters in `question.validation.js`.
- In `question.controller.js`, read `title`, `content`, and `req.user.id`; return `201` with `success`, `message`, and `data`.
- In `question.service.js`, create the question with the authenticated user's ID and generate a public question hash.
- In `vector.service.js`, generate and persist the question embedding using the question's title and content.
- Update `backend/db/schema.sql` only if an assigned database field or index is missing. Do not recreate existing tables.

**Conflict boundary**

Do not change list, single-question, search, or RAG behavior in the shared question files.

**Done when**

An authenticated valid request creates a question and ready vector; invalid input is rejected; the response contains the created question; and failures are passed to the existing error middleware.

**Source files**

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/src/api/question/validations/question.validation.js`
- `backend/db/schema.sql`

---

#### T-10 - List Questions

**What to do**

Implement the protected question-list endpoint with optional text filtering and a `mine` filter for the authenticated user.

**How to implement it**

- Use `GET /api/questions` with optional `search` and `mine` query parameters.
- Validate `search` as a string and `mine` as a boolean.
- Pass both filters and `req.user.id` to `getQuestionsService`.
- Return the service response with the existing `success` and `message` fields.
- Preserve list limits and ordering already defined by the service.

**Conflict boundary**

Do not change single-question retrieval or create-question logic in the same service/controller files.

**Done when**

The endpoint supports normal listing, text filtering, and `mine=true`; no other user's questions are included by the mine filter.

**Source files**

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/validations/question.validation.js`

---

#### T-10 - Get Single Question Details

**What to do**

Implement retrieval of one question and its associated answers through a public question hash.

**How to implement it**

- Use `GET /api/questions/:questionHash`.
- Validate the hash as exactly 16 lowercase hexadecimal characters.
- In the controller, pass the hash to `getSingleQuestionService` and return `200`.
- Ensure the service loads the question author and answers needed by the detail page.
- Preserve not-found behavior through the existing application error classes.

**Conflict boundary**

Only implement retrieval of the selected question. Do not implement answer creation or updates here.

**Done when**

A valid existing hash returns the question and answers; a malformed hash or missing question receives the existing standardized error response.

**Source files**

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/validations/question.validation.js`

---

#### T-11 - Semantic Search Questions

**What to do**

Convert the search text into an embedding and return ranked questions with an optional similarity threshold.

**How to implement it**

- Use `GET /api/questions/search`.
- Require `query` to have at least 5 characters; validate optional `k` from 1-20 and `threshold` from 0-1.
- Add a controller that converts numeric parameters and calls `searchQuestionsSemanticService`.
- Add or update the vector-search implementation in `vector.service.js`.
- Return ranked question data using the existing success-response shape.

**Conflict boundary**

Keep semantic question search separate from finding questions similar to an existing question.

**Done when**

Valid text queries return ranked results and invalid `k` or `threshold` values are rejected.

**Source files**

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/src/api/question/validations/question.validation.js`

---

#### T-11 - Find Similar Questions

**What to do**

Find questions with embeddings similar to a selected question.

**How to implement it**

- Use `GET /api/questions/:questionHash/similar`.
- Validate the 16-character question hash and optional `k`/`threshold` values.
- Load the source question embedding, compare candidate vectors, and exclude the source question.
- Return ranked similar questions through `getSimilarQuestionsService`.

**Conflict boundary**

Do not alter generic semantic text search or question detail retrieval.

**Done when**

The route accepts a valid hash and returns related questions, while invalid parameters receive the existing validation response.

**Source files**

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/src/api/question/validations/question.validation.js`

---

#### T-12 - Create Answer

**What to do**

Allow an authenticated user to post an answer to an existing question.

**How to implement it**

- Use `POST /api/answers`.
- Validate `questionId` as a positive integer and `content` as at least 20 characters.
- Pass `req.user.id`, `questionId`, and `content` to `createAnswerService`.
- Return `201` with `success`, `message`, and `data`.
- Verify that the question exists and preserve ownership through foreign keys or service checks.

**Conflict boundary**

Do not implement answer updates or deletion in this task; only create-answer behavior belongs here.

**Done when**

A valid authenticated answer is stored and linked to the question and user; invalid or missing question references are rejected.

**Source files**

- `backend/src/api/answer/routes/answer.routes.js`
- `backend/src/api/answer/controllers/answer.controller.js`
- `backend/src/api/answer/services/answer.service.js`
- `backend/src/api/answer/validations/answer.validation.js`
- `backend/db/schema.sql`

---

#### T-17 - AI Question Draft Coach

**What to do**

Provide AI suggestions that help a user improve a question title and body before posting.

**How to implement it**

- Use protected `POST /api/questions/draft-coach`.
- Require `content` and allow an optional `title`.
- Use `geminiTextCoach.service.js` for the provider call and keep API credentials in environment variables.
- Return structured coaching data, not a substituted or automatically posted question.
- Pass provider and validation failures through existing error handling.

**Conflict boundary**

Do not create or save a question in this endpoint.

**Done when**

A draft request returns useful title/body suggestions and invalid input or provider errors receive consistent responses.

**Source files**

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/geminiTextCoach.service.js`
- `backend/src/api/question/validations/question.validation.js`

---

#### T-18 - AI Answer Fit Evaluation

**What to do**

Assess whether an answer draft directly and substantively answers a selected question.

**How to implement it**

- Use protected `POST /api/questions/:questionHash/answer-fit`.
- Validate the question hash and require `answerText` of at least 20 characters.
- Load the question title and content, then pass them with the draft to `geminiTextCoach.service.js`.
- Return the assessment without storing or modifying the answer.

**Conflict boundary**

Do not create or update answers in this endpoint.

**Done when**

The endpoint evaluates against the correct question and returns a consistent fit result for valid drafts.

**Source files**

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/geminiTextCoach.service.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/validations/question.validation.js`

### Frontend

#### T-13 - Layout Shell

**What to do**

Provide the shared authenticated page frame with navigation and a content outlet.

**How to implement it**

- Keep `Outlet` in `Layout.jsx` and avoid replacing protected route behavior.
- Coordinate `Navbar.jsx` and `Sidebar.jsx` with the existing Auth context.
- Preserve responsive behavior and current route-based title/subtitle logic.
- Wire navigation only to routes already declared or owned in this task.

**Conflict boundary**

Do not change route protection or public pages. CSS changes must stay inside layout modules.

**Done when**

Authenticated pages render inside the shell, navigation works, and existing protected routes remain accessible.

**Source files**

- `frontend/src/components/Layout/Layout.jsx`
- `frontend/src/components/Layout/Layout.module.css`
- `frontend/src/components/Navbar/Navbar.jsx`
- `frontend/src/components/Navbar/Navbar.module.css`
- `frontend/src/components/Sidebar/Sidebar.jsx`
- `frontend/src/components/Sidebar/Sidebar.module.css`

---

#### T-14 - Dashboard Page

**What to do**

Build the protected dashboard/list view and connect it to the question API.

**How to implement it**

- Load questions through `questionService.getQuestions`.
- Provide loading, empty, error, and normal data states.
- Reuse `QuestionCard` and existing route conventions where available.
- Keep dashboard-specific presentation inside `Dashboard.module.css`.

**Conflict boundary**

Do not change question creation, detail rendering, or layout behavior.

**Done when**

The dashboard displays API questions and handles loading/error/empty states correctly.

**Source files**

- `frontend/src/pages/Dashboard/Dashboard.jsx`
- `frontend/src/pages/Dashboard/Dashboard.module.css`
- `frontend/src/services/question/question.service.js`

---

#### T-15 - Post Question Page

**What to do**

Create the protected form for posting a question and its optional AI draft-coach interaction.

**How to implement it**

- Add controlled title and content fields with the backend limits in mind.
- Call `questionService.createQuestion` on submit.
- Use `questionService.generateQuestionDraftCoach` only if the UI includes the coach feature.
- Prevent duplicate submits while a request is in progress.
- Navigate to the created question detail or dashboard after success using the response hash.

**Conflict boundary**

Do not modify question-list or detail-page rendering.

**Done when**

Valid submissions create questions, validation/API errors are visible, and duplicate submissions are prevented.

**Source files**

- `frontend/src/pages/PostQuestion/PostQuestion.jsx`
- `frontend/src/pages/PostQuestion/PostQuestion.module.css`
- `frontend/src/services/question/question.service.js`

---

#### T-16 and T-20 - Question Detail Page

**What to do**

Display one question and its answers, support answer submission, and surface AI answer-fit feedback where assigned.

**How to implement it**

- Load the question through `questionService.getSingleQuestion`.
- Load and submit answers through `answerService` without changing answer API contracts.
- Keep loading, not-found, and error states isolated from normal rendering.
- If implementing answer-fit UI, call `assessAnswerFit` only for a draft and do not save it.
- Keep question and answer presentation in the page and existing card components.

**Conflict boundary**

Do not change answer ownership or backend routes. Coordinate with T-12/T-18 owners for shared API fields.

**Done when**

The detail page loads, displays, and posts answers correctly; AI feedback is optional, advisory, and never silently submitted.

**Source files**

- `frontend/src/pages/QuestionDetail/QuestionDetail.jsx`
- `frontend/src/pages/QuestionDetail/QuestionDetail.module.css`
- `frontend/src/services/question/question.service.js`
- `frontend/src/services/answer/answer.service.js`

---

#### T-21 - My Questions Page

**What to do**

Build the authenticated page that lists only the current user's questions.

**How to implement it**

- Call `questionService.getQuestions({ mine: true })`.
- Add loading, empty, error, and normal states.
- Reuse `QuestionCard` and existing dashboard styling patterns without duplicating layout logic.
- Link question cards to their detail routes.

**Conflict boundary**

Do not alter the question API or dashboard behavior.

**Done when**

The page shows only the authenticated user's questions and handles API state changes correctly.

**Source files**

- `frontend/src/pages/MyQuestions/MyQuestions.jsx`
- `frontend/src/pages/MyQuestions/MyQuestions.module.css`
- `frontend/src/services/question/question.service.js`

## Milestone 3: Knowledge Base (RAG)

### Backend

#### T-22 - Upload and Process RAG Document

**What to do**

Allow an authenticated user to upload a PDF, store its metadata, extract text by page, split it into chunks, create embeddings, and report processing status.

**How to implement it**

- Register `POST /api/rag/documents` in `rag.routes.js`.
- Configure Multer in `rag.upload.config.js` and keep PDF/type/size validation explicit.
- Validate or sanitize the upload before calling the controller.
- Save a document as the authenticated user, then extract and chunk PDF text.
- Create document chunk embeddings through the shared vector implementation.
- Store and update `pending`, `ready`, or `failed` status and an error message.
- Use `001-rag-documents.sql` for existing databases and `schema.sql` for fresh installs.

**Conflict boundary**

Do not change question embeddings or question tables. One RAG route owner should coordinate T-22 through T-24 route/controller exports.

**Done when**

A PDF upload creates document, chunk, and vector records; processing status is accurate; and failed processing leaves useful metadata.

**Source files**

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.upload.config.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/db/migrations/001-rag-documents.sql`
- `backend/db/schema.sql`

---

#### T-23 - Semantic Search in RAG Document

**What to do**

Search a selected document's chunks with a text query and return ranked excerpts.

**How to implement it**

- Use protected `GET /api/rag/documents/:documentId/search`.
- Validate a positive document ID, non-empty query, max 2000 characters, and optional `k` 1-20.
- Verify document ownership before searching.
- Embed the query and rank chunks belonging only to the selected document.
- Return excerpts with enough page/chunk metadata for citations.

**Conflict boundary**

Do not search documents owned by another user or return chunks from another document.

**Done when**

Valid queries return ranked chunks and ownership, ID, and query validation are enforced.

**Source files**

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/question/service/vector.service.js`

---

#### T-23 - AI Query Grounded in RAG Document

**What to do**

Answer a user question using only relevant chunks from one owned PDF.

**How to implement it**

- Use protected `POST /api/rag/documents/:documentId/query`.
- Validate the document ID and query with the same limits used by document search.
- Verify document ownership, retrieve relevant chunks, and send grounded context to the AI provider.
- Include answer and citation metadata in the response.
- Handle missing context and provider failures without inventing unsupported facts.

**Conflict boundary**

Do not mix chunks from other documents or allow a user to query someone else's document.

**Done when**

Answers are grounded in returned document chunks and expose citations or state that no supporting context was found.

**Source files**

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/question/service/vector.service.js`

---

#### T-24 - Get RAG Document Metadata

**What to do**

Return metadata for one document owned by the authenticated user.

**How to implement it**

- Use protected `GET /api/rag/documents/:documentId`.
- Validate the document ID and verify ownership in the service.
- Include title, MIME type, size, status, timestamps, and processing error information when available.
- Return not-found or forbidden-style application errors consistently.

**Conflict boundary**

Do not stream or delete the file in this endpoint.

**Done when**

An owner can retrieve metadata and another user's document cannot be accessed.

**Source files**

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`

---

#### T-24 - Stream RAG Document PDF

**What to do**

Stream an owned PDF inline for a browser preview.

**How to implement it**

- Use protected `GET /api/rag/documents/:documentId/file`.
- Resolve the stored path through the service rather than accepting a client path.
- Verify ownership and set `application/pdf` with a safe `Content-Disposition` filename.
- Protect against path traversal and CR/LF characters in titles.

**Conflict boundary**

Do not serve arbitrary filesystem paths or expose another user's PDF.

**Done when**

The owner receives the PDF for inline viewing and unauthorized or missing files fail safely.

**Source files**

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/rag/rag.upload.config.js`

---

#### T-24 - List My RAG Documents

**What to do**

Return the authenticated user's RAG document list.

**How to implement it**

- Use protected `GET /api/rag/documents`.
- Pass `req.user.id` to `listDocumentsForUserService`.
- Return metadata in newest-first order unless a service convention says otherwise.
- Exclude documents owned by other users.

**Conflict boundary**

Do not add upload or delete behavior to this endpoint.

**Done when**

The list contains only the authenticated user's documents and accurate processing status.

**Source files**

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`

---

#### T-24 - Delete RAG Document

**What to do**

Delete an owned document and all data and files associated with it.

**How to implement it**

- Use protected `DELETE /api/rag/documents/:documentId`.
- Validate the document ID and verify ownership.
- Delete vectors and chunks through database cascades or explicit service operations.
- Remove the stored file safely and handle partial failures without deleting unrelated files.

**Conflict boundary**

Do not delete another user's document or alter upload configuration for unrelated RAG tasks.

**Done when**

Deleting an owned document removes its database records and file, while unauthorized deletion is rejected.

**Source files**

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/rag/rag.upload.config.js`

### Frontend

#### T-24 and T-25 - RAG Documents Page

**What to do**

Build the complete RAG document workspace: upload PDFs, list documents, display status, preview files, search, ask grounded questions, and delete documents.

**How to implement it**

- Add or preserve the `/rag-documents` protected route in `App.jsx`.
- Use `ragService` for every RAG API operation; do not call fetch or axios directly in the page.
- Use an object URL from `fetchPdfObjectUrl` for preview and revoke it when replaced or unmounted.
- Support loading, empty, processing, ready, failed, error, and deleting states.
- Render grounded answers through `RagAnswerBody`.
- Poll processing documents with a bounded interval and stop polling when none remain.
- Confirm deletion and refresh the document list after success.

**Conflict boundary**

Coordinate `App.jsx` route changes with layout owners. Keep RAG styles inside `RagDocuments.module.css` and answer styles inside `RagAnswerBody.module.css`.

**Done when**

Users can upload, monitor, preview, search, query, and delete only their own documents with clear UI feedback.

**Source files**

- `frontend/src/App.jsx`
- `frontend/src/pages/RagDocuments/RagDocuments.jsx`
- `frontend/src/pages/RagDocuments/RagDocuments.module.css`
- `frontend/src/services/rag/rag.service.js`
- `frontend/src/components/RagAnswerBody/RagAnswerBody.jsx`
- `frontend/src/components/RagAnswerBody/RagAnswerBody.module.css`
