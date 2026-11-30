# Interview Preparation

## Mission One: Initial Predictions

These are my predictions before implementing the Employee Explorer.

### 1. Where will each of the three requests run?

- **Employee Profile:** I expect this request to run in a Server Component because the employee information is needed when the page loads.
- **Recent Posts Preview:** I expect this request to run in an asynchronous Server Component inside its own Suspense boundary.
- **Explore All Posts:** I expect this request to run in a Client Component after the user clicks the button.

### 2. What should remain visible while the server posts preview loads?

I expect the employee profile to remain visible while the recent posts preview is loading. Only the posts section should display its Suspense fallback until the posts are ready.

### 3. Will wrapping a click-handler fetch in Suspense automatically display its fallback?

I expect that it will not. A fetch request started inside a click handler does not automatically activate Suspense. I think the loading state will need to be managed separately in the Client Component.

### 4. If an HTTP response has status 503, will fetch automatically throw?

I expect that fetch will not automatically throw for an HTTP 503 response. It will return a Response object, so I will need to check the response status or `response.ok` and handle the error myself.


## Final Explanations

### 1. Where does each request execute, and what evidence helped you verify that?

The Employee Profile and Recent Posts Preview use Server Components, so their requests execute on the server.

The Posts Explorer uses a Client Component because the user controls when the request happens by clicking the Fetch Posts button. Its request runs in the browser.

I verified the client-side request using the browser's Network tab. I confirmed that it did not appear before clicking the button and appeared after clicking it. I also checked the component implementation to confirm that the Employee Profile and Recent Posts Preview are Server Components.

### 2. Why did you choose server fetching for the profile and client fetching for the button?

I chose server fetching for the Employee Profile because its data is needed when the page loads. There is no reason to wait for the user to click a button.

For Posts Explorer, I used client fetching because I wanted the user to control when posts are loaded. This also allowed me to build interactive loading, success, empty, and error states.

### 3. What activates the preview’s Suspense fallback? Why doesn’t the click-handler request activate it automatically?

The Suspense fallback appears when the Recent Posts Server Component is waiting for its asynchronous work to finish.

The click-handler request does not activate that fallback automatically because it is started inside a Client Component event handler. It is not a suspended render operation handled by that Suspense boundary. Instead, I manage its loading state using `useState` and display a Loading message.

### 4. What would change if you moved the preview’s boundary around the whole dashboard?

If I moved the Suspense boundary around the whole dashboard, more of the page could be replaced by the fallback while the preview was loading.

That would make the user wait for the dashboard content instead of seeing the available sections immediately. Keeping the boundary around only the Recent Posts Preview gives a better experience because the Employee Profile and the rest of the page remain visible.

### 5. How does your custom error class help, and what does `super(message)` do?

I created a custom `ApiError` class that extends JavaScript's built-in `Error` class. It stores the HTTP status along with the error message, so I can distinguish HTTP errors from other failures and show a more useful message.

`super(message)` calls the constructor of the parent `Error` class and passes it the message. This initializes the normal error message property. I also set the error name to `ApiError` and stored the HTTP status in a separate property.

### 6. What is the difference between an HTTP failure, a network failure, and an empty result?

- **HTTP failure:** The server responds, but the response has an unsuccessful status code, such as 503. I check `response.ok` and throw an `ApiError` containing the status.
- **Network failure:** The request cannot successfully reach the server, for example because of a connection problem. In this case, `fetch` can reject before returning a response.
- **Empty result:** The request succeeds, but the returned data is an empty array. This is not an error, so the application displays "No posts found."

I tested the HTTP Error and Empty scenarios using simulated responses locally. They were test scenarios, not actual responses from JSONPlaceholder.

### 7. What happens if employee ID 1 is changed to 2 in all three sections?

Each section would request data for employee ID 2 instead of employee ID 1.

The Employee Profile would display employee 2's information, and both Recent Posts Preview and Posts Explorer would request posts belonging to employee 2.

This works because the employee ID is included in the API request URLs. However, I need to update the ID consistently in all three sections; otherwise, the page could display information and posts belonging to different employees.

### 8. Which decision did you personally verify rather than accepting without checking?

I personally verified that the Posts Explorer request only happens after clicking the Fetch Posts button.

I opened the browser's Network tab, selected Fetch/XHR, and checked the requests before clicking. No client-side posts request appeared at that point. After clicking the button, I saw the request appear.

This confirmed that the client-side fetching was actually triggered by the user interaction, rather than happening automatically when the page loaded.

### 9. AI Assistance and Verification

I used AI as a learning and development assistant during this project.

One meaningful suggestion was to create a custom `ApiError` class extending JavaScript's built-in `Error` class. The class stores the HTTP status together with the error message, making HTTP failures easier to identify and handle.

I checked this suggestion by implementing the class and testing the simulated HTTP 503 scenario. The application displayed the expected error message with the status code.

I accepted this suggestion because it made the error-handling logic clearer and easier to maintain. I also made sure I understood how the class works, including the use of `super(message)` and `instanceof`.