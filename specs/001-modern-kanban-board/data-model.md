# Data Model: Modern Kanban Board

## Entities

### Task
Represents a single task on the Kanban board.

**Fields**:
-   `id`: `string` (unique identifier)
-   `title`: `string`
-   `description`: `string`
-   `columnId`: `string` (foreign key to Column)

**Validation**:
-   `id` is required and must be unique.
-   `title` is required and cannot be empty.
-   `columnId` is required.

### Column
Represents a single column on the Kanban board.

**Fields**:
-   `id`: `string` (unique identifier)
-   `title`: `string`
-   `taskIds`: `string[]` (ordered list of task IDs)

**Validation**:
-   `id` is required and must be unique.
-   `title` is required and cannot be empty.

### Board
Represents the Kanban board itself.

**Fields**:
-   `columnIds`: `string[]` (ordered list of column IDs)

**Validation**:
-   `columnIds` is required.

## Relationships
-   A **Board** has many **Columns**.
-   A **Column** has many **Tasks**.

## State Transitions
-   A **Task** can move from one **Column** to another. This is achieved by removing the `taskId` from the source column's `taskIds` array and adding it to the destination column's `taskIds` array.
