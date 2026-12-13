import { RouterProvider } from "react-router-dom";

import { AppProviders } from "./providers/app-providers";
import { router } from "./router/routes";

function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}

export default App;
