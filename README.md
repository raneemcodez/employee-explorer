
# Employee Explorer

**Author:** Raneem Mohammad Alrefaie

Employee Explorer is a Next.js application built to explore different data-fetching approaches using Server Components and Client Components.

The dashboard displays an employee profile, loads a recent posts preview independently, and allows users to fetch and explore posts on demand.

## Features

- **Employee Profile:** Fetches and displays an employee's name, email, and company using a Server Component.
- **Recent Posts Preview:** Fetches up to three posts on the server and uses a focused Suspense boundary to handle its loading state independently.
- **Posts Explorer:** A Client Component that fetches posts only when the user clicks the Fetch Posts button.
- **Loading States:** Provides feedback while requests are in progress.
- **Error Handling:** Uses a custom `ApiError` class to handle HTTP errors and preserve their status codes.
- **Empty State:** Displays a clear message when the API returns an empty array.
- **Retry:** Allows users to retry after a failed request.

## Demo Scenarios

The Posts Explorer includes four scenarios that can be selected from the scenario dropdown:

| Scenario | Behavior |
|---|---|
| Success | Fetches real posts from JSONPlaceholder. |
| Slow | Adds an artificial 7-second delay before fetching real posts. |
| HTTP Error | Simulates an HTTP 503 Service Unavailable response locally. |
| Empty | Simulates a successful HTTP 200 response containing an empty array. |

The user must click **Fetch Posts** to start the request. The scenario selector does not fetch data automatically.

The Recent Posts Preview also includes an intentional 2-second delay so its Suspense loading fallback can be observed.

## Tech Stack

- Next.js 16.4.6
- React
- TypeScript
- CSS
- JSONPlaceholder API

## Getting Started

### 1. Clone the repository

```bash
git assignment-3-maya-interview
cd employee-explorer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

Run ESLint:

```bash
npm run lint
```

Build the application:

```bash
npm run build
```

Manual testing results and screenshots are documented in:

- `docs/TESTING.md`
- `docs/screenshots/`

## Project Documentation

Additional explanations and testing evidence are available in the `docs/` directory:

- `docs/INTERVIEW.md` – Initial predictions, technical explanations, and AI assistance disclosure.
- `docs/TESTING.md` – Manual testing results and outcomes.

## Limitations

- The application uses the public JSONPlaceholder API, which provides sample data rather than a real employee management backend.
- The HTTP Error and Empty scenarios use locally simulated responses. They do not represent actual error or empty responses returned by JSONPlaceholder.
- The Slow scenario uses an artificial 7-second delay for demonstration purposes.
- The Recent Posts Preview uses an artificial 2-second delay to make its loading state observable.
- The application does not include authentication, a database, or persistent user data.
