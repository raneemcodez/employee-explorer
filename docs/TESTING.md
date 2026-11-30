
# Testing Report

This document records the manual testing performed on the Employee Explorer application. Each test includes its expected result, actual result, and final status.

## 1. Server Components

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Employee Profile | Display the employee's name, email, and company name. | Displayed Leanne Graham, Sincere@april.biz, and Romaguera-Crona. | PASS |
| Recent Posts Preview | Display up to three post titles after loading. | The preview loaded and displayed the post titles. | PASS |
| Loading Fallback | Keep the page shell and other sections visible while the preview is loading. | The loading fallback appeared while the rest of the page remained visible. | PASS |

## 2. Client-Side Data Fetching

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Fetch on Demand | Send a posts request only after the user clicks the Fetch Posts button. | No client-side posts request appeared before clicking. The request appeared after clicking. | PASS |
| Loading State | Show a loading indicator and disable the button while fetching. | The button displayed "Loading..." and was disabled during the request. | PASS |
| Success State | Display the fetched posts, including their titles and bodies. | The posts appeared successfully after loading. | PASS |

## 3. Error Handling and Recovery

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| HTTP Error | Display an error message containing the HTTP status when the response is unsuccessful. | The simulated 503 response displayed: `API Error (503): Failed to fetch posts`. | PASS |
| Empty Response | Display a clear message when the API returns an empty array. | The empty scenario displayed "No posts found." without showing an API error. | PASS |
| Recovery After Error | Allow the user to retry after an error and clear the previous error when the request succeeds. | After switching to Success and clicking Retry, the posts appeared and the error message disappeared. | PASS |
| Section Independence | Keep the Employee Profile and Recent Posts sections visible when the client-side request fails. | The error appeared while both sections remained visible. | PASS |

## 4. Accessibility and Responsive Design

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Keyboard Navigation | Allow users to reach the scenario selector and Fetch Posts button using the keyboard. | Tab navigation reached both controls, and Enter activated the button. | PASS |
| Responsive Layout (360px) | Keep the page readable and usable on a narrow mobile viewport without horizontal scrolling. | The layout remained readable and usable at 360px, with no horizontal scrolling or layout issues. | PASS |

## 5. Test Notes

- The HTTP Error and Empty scenarios use locally simulated responses. They do not represent responses returned by JSONPlaceholder.
- The Slow scenario adds an artificial 7-second delay before making the real API request.
- The Recent Posts preview uses an intentional 2-second delay to make its loading state observable.
- All checks listed above were performed manually in the browser.

## 6. Test Evidence

Screenshots documenting the tests are stored in:

`docs/screenshots/`
