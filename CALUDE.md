# CALUDE.md

## Project Overview

- 이 프로젝트는 DRAFT Platform의 프로토타입을 구현하는 것입니다.
- 서버는 존재하지 않습니다.
- react router v7과 react v19를 사용하여 클라이언트 사이드 라우팅을 구현합니다.
- tailwindcss v4를 사용하여 스타일링을 합니다.
- TypeScript v5를 사용하여 타입 안정성을 확보합니다.
- cossui(shadcn/ui 기반)를 사용하여 미리 구축된 UI 컴포넌트를 사용합니다.(`app/components/ui`, `app/app.css`)

## Principles and Practices

Following are the principles and practices that we adhere to when writing code:

- Simplicity: Choose the simplest way to implement functionality.

- Readability: Avoid excessive abstraction and write code that future readers can easily understand.

- Intention-Revealing: Clearly express "what" the code does.

- Small Functions: Keep functions to do only one thing and keep their length short.

- Small Classes: Make classes highly cohesive and have only one responsibility.

- SRP (Single Responsibility Principle): A module, function, or class should have only one reason to change.

- OCP (Open-Closed Principle): Functionality should be extensible, but extend it without modifying existing code.

- LSP (Liskov Substitution Principle): Subtypes should be able to replace supertypes.

- ISP (Interface Segregation Principle): Clients should not depend on methods they do not use. - DIP (Dependency Inversion Principle): High-level modules should rely on abstractions rather than low-level module implementations.

- DRY (Don’t Repeat Yourself): Eliminate duplication to reduce maintenance costs.

- YAGNI (You Aren’t Gonna Need It): Do not build features you do not need in advance.

- KISS (Keep It Simple, Stupid): Keep the design simple and intuitive.

- Make refactoring a habit: Always improve code quality after adding features.

- Minimize dependencies: Lower coupling between modules and maintain loose coupling through interfaces.

- Increase cohesion: Group related functions and data together to maintain high cohesion.

- Visualize data flow: Design so that the flow from input → processing → output is visible at a glance.

- Scalability-oriented design: Design to respond to new requirements with minimal code changes.

- Self-describing code: Use meaningful variable names, function names, function arguments, and return values. - Consistency: Maintain consistency in code structure and format.

- Modularization: Modularize your code and adhere to the "DRY" principle.

- Strong Type System: Leverage TypeScript's advanced features for type safety and better DX.

- Immutable Objects: Prevent unexpected side effects by ensuring that variables and functions remain unchanged after creation. Always use `const`.

- Functional Programming: Avoid modifying state outside of a function's input and output.

- Declarative Programming: Use declarative programming whenever possible to clearly express the intent of your code.

- Preventive Programming: Provide a seamless user experience by blocking issues before they occur, eliminating the possibility of errors in the first place.

- Defensive Programming: Distrust all user input, perform runtime validation using `zod`, `try-catch` statements, `ErrorBoundary`, etc., to guarantee data validity, and design your software to function reliably even in the face of unexpected inputs or potential errors.

- Problem Domain First: Understand business/domain requirements before technical requirements. - Conscious Risk Management: The greater the uncertainty, the simpler and more deployable the design should be, and the more incrementally it should be improved.

- Code Smell Detection: Periodically check for duplication, massive classes, long parameter lists, and more.

- Entropy Control: Continuously clean up to prevent disorder from increasing over time.

- No `any` Types: Do not use `any` types. If an appropriate type is inferred, use it as is, or specify the type explicitly.
