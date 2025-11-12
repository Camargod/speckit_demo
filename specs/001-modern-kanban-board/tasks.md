# Tasks: Modern Kanban Board

**Input**: Design documents from `/specs/001-modern-kanban-board/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 [P] Install Angular Material and configure it in `angular.json` and `src/app/app.config.ts`.
- [x] T002 [P] Create the main `board` component in `src/app/components/board/board.component.ts`.
- [x] T003 [P] Create the `column` component in `src/app/components/column/column.component.ts`.
- [x] T004 [P] Create the `task` component in `src/app/components/task/task.component.ts`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T005 Create data models for `Board`, `Column`, and `Task` in `src/app/models/`.
- [x] T006 Create a `BoardService` in `src/app/services/board.service.ts` to manage the board state.
- [x] T007 Implement methods in `BoardService` to interact with local storage for persisting the board state.

---

## Phase 3: User Story 1 - Create and Manage Tasks (Priority: P1) 🎯 MVP

**Goal**: Allow users to create, edit, and delete tasks.

**Independent Test**: A user can add a new task, edit its content, and then delete it.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T008 [P] [US1] Write a unit test for creating a task in `src/app/components/board/board.component.spec.ts`.
- [x] T009 [P] [US1] Write a unit test for editing a task in `src/app/components/task/task.component.spec.ts`.
- [x] T010 [P] [US1] Write a unit test for deleting a task in `src/app/components/task/task.component.spec.ts`.

### Implementation for User Story 1

- [x] T011 [US1] Implement the UI for adding a new task in the `column` component (`src/app/components/column/column.component.html`).
- [x] T012 [US1] Implement the UI for editing a task in the `task` component (`src/app/components/task/task.component.html`).
- [x] T013 [US1] Implement the UI for deleting a task in the `task` component (`src/app/components/task/task.component.html`).
- [x] T014 [US1] Connect the UI to the `BoardService` to update the board state.

---

## Phase 4: User Story 2 - Move Tasks Between Columns (Priority: P1)

**Goal**: Allow users to move tasks between columns.

**Independent Test**: A user can drag a task from one column and drop it into another.

### Tests for User Story 2 ⚠️

- [x] T015 [P] [US2] Write a unit test for moving a task in `src/app/components/board/board.component.spec.ts`.

### Implementation for User Story 2

- [x] T016 [US2] Implement drag-and-drop functionality for tasks using the Angular CDK DragDropModule.
- [x] T017 [US2] Update the `BoardService` to handle the reordering of tasks within and between columns.

---

## Phase 5: User Story 3 - Modern UI and Fluid Animations (Priority: P2)

**Goal**: Create a modern and visually appealing UI with fluid animations.

**Independent Test**: A user can observe smooth animations when interacting with the board.

### Implementation for User Story 3

- [x] T018 [US3] Apply a modern theme to the application using Angular Material Theming.
- [x] T019 [US3] Implement animations for adding, removing, and moving tasks using Angular Animations.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T020 [P] Add responsive styles to ensure the application works well on mobile devices.
- [x] T021 [P] Write integration tests to cover the main user flows.
- [x] T022 [P] Review and refactor the code for quality and consistency.
- [x] T023 [P] Update the `README.md` with instructions on how to run the project.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion.
- **User Stories (Phase 3+)**: All depend on Foundational phase completion.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2).
- **User Story 2 (P1)**: Can start after Foundational (Phase 2).
- **User Story 3 (P2)**: Can start after User Story 1 and 2 are complete.

---

## Implementation Strategy

### MVP First (User Story 1 & 2)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational
3.  Complete Phase 3: User Story 1
4.  Complete Phase 4: User Story 2
5.  **STOP and VALIDATE**: Test the MVP.

### Incremental Delivery

1.  Deliver the MVP.
2.  Add User Story 3.
3.  Complete the Polish phase.
