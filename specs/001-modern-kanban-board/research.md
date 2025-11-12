# Research: Modern Kanban Board

## Design System

**Decision**: We will use Angular Material as the design system for this project.

**Rationale**:
-   **Official Angular library**: Angular Material is maintained by the Angular team and provides a set of high-quality, reusable UI components that are designed to work seamlessly with Angular.
-   **Comprehensive component library**: It offers a wide range of components that will cover most of our needs for building the Kanban board.
-   **Excellent documentation and community support**: Angular Material has extensive documentation and a large community, which will make it easy to find help and examples.
-   **Theming capabilities**: It provides a flexible theming system that will allow us to create a modern and unique visual identity for our application.

**Alternatives considered**:
-   **NG-ZORRO**: A popular and feature-rich component library for Angular. While it's a great option, we've chosen Angular Material for its official support and closer integration with the Angular ecosystem.
-   **PrimeNG**: Another comprehensive component library for Angular. It offers a lot of advanced components, but for our current needs, Angular Material is a better fit.

## Angular Version Update

**Decision**: We will proceed with Angular 17 for now and re-evaluate the update to Angular 18 after the initial version is complete.

**Rationale**:
-   **Stability**: The project is already initialized and stable with Angular 17. Updating to a new major version right now could introduce unexpected issues and delays.
-   **Minimal impact**: The features we are building for the initial version are not dependent on any specific features of Angular 18.
-   **Incremental approach**: We can plan for the update to Angular 18 as a separate task after the MVP is delivered. This will allow us to focus on delivering the core features of the Kanban board first.

**Alternatives considered**:
-   **Update to Angular 18 immediately**: This would allow us to take advantage of the latest features and improvements in Angular. However, the risk of introducing breaking changes and delaying the project outweighs the benefits for now.
