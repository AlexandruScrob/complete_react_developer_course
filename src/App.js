import { Routes, Route } from "react-router-dom";

import { useEffect, lazy, Suspense } from "react";
import { useDispatch } from "react-redux";

// import {
//   createUserDocumentFromAuth,
//   onAuthStateChangedListener,
//   getCurrentUser,
// } from "./utils/firebase/firebase.utils";

// import Home from "./routes/home/home.component";
// import Navigation from "./routes/navigation/navigation.component";
// import Authentication from "./routes/authentication/authentication.component";
// import Shop from "./routes/shop/shop.component.jsx";
// import Checkout from "./routes/checkout/checkout.component";
import Spinner from "./components/spinner/spinner.component";
import { checkUserSession } from "./store/user/user.action";

const Home = lazy(() => import("./routes/home/home.component"));
const Authentication = lazy(() =>
  import("./routes/authentication/authentication.component")
);
const Navigation = lazy(() =>
  import("./routes/navigation/navigation.component")
);
const Shop = lazy(() => import("./routes/shop/shop.component.jsx"));
const Checkout = lazy(() => import("./routes/checkout/checkout.component"));

// just index (or index={true} matches the parent path)
const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkUserSession());
    // const unsubscribe = onAuthStateChangedListener((user) => {
    //   if (user) {
    //     createUserDocumentFromAuth(user);
    //   }
    //   dispatch(setCurrentUser(user));
    // });
    // return unsubscribe;
  }, []);
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route index element={<Home />} />
          <Route path="shop/*" element={<Shop />} />
          <Route path="auth" element={<Authentication />} />
          <Route path="checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
