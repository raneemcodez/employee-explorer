# Employee Explorer

**Author:** Raneem Mohammad Alrefaie

Employee Explorer is a Next.js application built to demonstrate different data-fetching patterns using Server Components and Client Components.

The dashboard displays an employee profile, loads a recent posts preview independently, and allows users to fetch and explore posts on demand.

## Features

- **Employee Profile:** Fetches and displays an employee's name, email, and company using a Server Component.
- **Recent Posts Preview:** Fetches up to three posts on the server, with an independent Suspense boundary and loading fallback.
- **Posts Explorer:** A Client Component that fetches posts only when the user clicks the Fetch Posts button.
- **Independent Loading States:** Each data-fetching section manages its own loading experience.
- **Error Handling:** Uses a custom `ApiError` class to handle HTTP errors while preserving their status codes.
- **Empty State:** Displays a clear message when the API returns an empty array.
- **Retry:** Allows users to retry a request after a failure.

## Demo Scenarios

The Posts Explorer provides four scenarios that can be selected from the scenario dropdown.

| Scenario | Behavior | Expected Result |
|---|---|---|
| Success | Fetches real posts from JSONPlaceholder. | The posts are displayed successfully. |
| Slow | Adds an artificial 2-second delay before fetching real posts. | A loading indicator remains visible while the request is delayed, then the posts appear. |
| HTTP Error | Simulates an HTTP 503 Service Unavailable response locally. | An error message is displayed, with an option to retry. |
| Empty | Simulates a successful HTTP 200 response containing an empty array. | An empty-state message is displayed. |

**How to test the scenarios:**

1. Open the Posts Explorer section.
2. Select a scenario from the dropdown.
3. Click **Fetch Posts** to start the request.
4. Observe the loading, success, error, or empty state depending on the selected scenario.

Changing the scenario does not automatically trigger a request. The user must click **Fetch Posts**.

The Recent Posts Preview also includes an intentional 2-second delay so its independent Suspense loading fallback can be observed.

## Data Source

The application uses the public [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) as a demo data source.

The application retrieves:
- Employee information from `/users/1`.
- Employee posts from `/posts?userId=1`.

The Slow, HTTP Error, and Empty scenarios are implemented locally for demonstration purposes. They do not change the JSONPlaceholder API itself.

## Tech Stack

- Next.js 16.4.6
- React
- TypeScript
- Tailwind CSS
- JSONPlaceholder API

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.
- Git installed.

### 1. Clone the repository

```bash
git clone --branch assignment-3-maya-interview https://github.com/raneemcodez/employee-explorer.git
cd employee-explorer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

### Automated Checks

Run ESLint:

```bash
npm run lint
```

Build the application:

```bash
npm run build
```

### Manual Testing

The application should also be tested through its main user interactions:

- Verify that the employee profile loads correctly.
- Observe the independent loading fallback in Recent Posts Preview.
- Test all four Posts Explorer scenarios.
- Verify that the loading, error, empty, and success states behave as expected.
- Confirm that Retry works after a failed request.

Manual testing outcomes and screenshots are documented in:

- `docs/TESTING.md`
- `docs/screenshots/`

## Project Documentation

Additional project documentation is available in the `docs/` directory:

- `docs/INTERVIEW.md` — Initial predictions, technical explanations, and AI assistance disclosure.
- `docs/TESTING.md` — Manual testing scenarios, results, and outcomes.
- `docs/screenshots/` — Screenshots supporting the testing evidence.

## Limitations

- The application uses JSONPlaceholder, which provides sample data rather than a real employee management backend.
- The HTTP Error and Empty scenarios use locally simulated responses. They do not represent actual error or empty responses returned by JSONPlaceholder.
- The Slow scenario uses an artificial 7-second delay for demonstration purposes.
- The Recent Posts Preview uses an artificial 7-second delay to make its Suspense loading state observable.
- The application does not include authentication, a database, or persistent user data.