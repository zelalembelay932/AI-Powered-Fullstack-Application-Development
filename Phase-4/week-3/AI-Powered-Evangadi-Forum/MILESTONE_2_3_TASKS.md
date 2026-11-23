# Milestones 2 and 3 — Task and Source File List

Task names and IDs are taken from the [Master Task List](https://github.com/Evangadi-Academy/ai-powered-forum-project/blob/main/tasks/MASTER_TASK_LIST.md). Paths below are relative to the `AI-Powered-Evangadi-Forum` project directory.

## Milestone 2: Questions & Answers

### Backend

#### Create Question & Auto-Embed (T-09) — Backend

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/src/api/question/validations/question.validation.js`
- `backend/db/schema.sql`

#### List Questions (T-10) — Backend

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/validations/question.validation.js`

#### Get Single Question Details (T-10) — Backend

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/validations/question.validation.js`

#### Semantic Search Questions (T-11) — Backend

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/src/api/question/validations/question.validation.js`

#### Find Similar Questions (T-11) — Backend

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/src/api/question/validations/question.validation.js`

#### Create Answer (T-12) — Backend

- `backend/src/api/answer/routes/answer.routes.js`
- `backend/src/api/answer/controllers/answer.controller.js`
- `backend/src/api/answer/services/answer.service.js`
- `backend/src/api/answer/validations/answer.validation.js`
- `backend/db/schema.sql`

#### AI Question Draft Coach (T-17) — Backend

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/geminiTextCoach.service.js`
- `backend/src/api/question/validations/question.validation.js`

#### AI Answer Fit Evaluation (T-18) — Backend

- `backend/src/api/question/routes/question.routes.js`
- `backend/src/api/question/controller/question.controller.js`
- `backend/src/api/question/service/geminiTextCoach.service.js`
- `backend/src/api/question/service/question.service.js`
- `backend/src/api/question/validations/question.validation.js`

### Frontend

#### Layout Shell (T-13) — Frontend

- `frontend/src/components/Layout/Layout.jsx`
- `frontend/src/components/Layout/Layout.module.css`
- `frontend/src/components/Navbar/Navbar.jsx`
- `frontend/src/components/Navbar/Navbar.module.css`
- `frontend/src/components/Sidebar/Sidebar.jsx`
- `frontend/src/components/Sidebar/Sidebar.module.css`

#### Dashboard Page (T-14) — Frontend

- `frontend/src/pages/Dashboard/Dashboard.jsx`
- `frontend/src/pages/Dashboard/Dashboard.module.css`
- `frontend/src/services/question/question.service.js`

#### Post Question Page (T-15) — Frontend

- `frontend/src/pages/PostQuestion/PostQuestion.jsx`
- `frontend/src/pages/PostQuestion/PostQuestion.module.css`
- `frontend/src/services/question/question.service.js`

#### Question Detail Page (T-16 & T-20) — Frontend

- `frontend/src/pages/QuestionDetail/QuestionDetail.jsx`
- `frontend/src/pages/QuestionDetail/QuestionDetail.module.css`
- `frontend/src/services/question/question.service.js`
- `frontend/src/services/answer/answer.service.js`

#### My Questions Page (T-21) — Frontend

- `frontend/src/pages/MyQuestions/MyQuestions.jsx`
- `frontend/src/pages/MyQuestions/MyQuestions.module.css`
- `frontend/src/services/question/question.service.js`

## Milestone 3: Knowledge Base (RAG)

### Backend

#### Upload & Process RAG Document (T-22) — Backend

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.upload.config.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/question/service/vector.service.js`
- `backend/db/migrations/001-rag-documents.sql`
- `backend/db/schema.sql`

#### Semantic Search in RAG Document (T-23) — Backend

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/question/service/vector.service.js`

#### AI Query Grounded in RAG Document (T-23) — Backend

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/question/service/vector.service.js`

#### Get RAG Document Metadata (T-24) — Backend

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`

#### Stream RAG Document PDF (T-24) — Backend

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/rag/rag.upload.config.js`

#### List My RAG Documents (T-24) — Backend

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`

#### Delete RAG Document (T-24) — Backend

- `backend/src/api/rag/rag.routes.js`
- `backend/src/api/rag/rag.validation.js`
- `backend/src/api/rag/rag.controller.js`
- `backend/src/api/rag/rag.service.js`
- `backend/src/api/rag/rag.upload.config.js`

### Frontend

#### RAG Documents Page (T-24 & T-25) — Frontend

- `frontend/src/App.jsx`
- `frontend/src/pages/RagDocuments/RagDocuments.jsx`
- `frontend/src/pages/RagDocuments/RagDocuments.module.css`
- `frontend/src/services/rag/rag.service.js`
- `frontend/src/components/RagAnswerBody/RagAnswerBody.jsx`
- `frontend/src/components/RagAnswerBody/RagAnswerBody.module.css`
