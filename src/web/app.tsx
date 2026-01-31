import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Browse from "./pages/browse";
import Admin from "./pages/admin";
import { Provider } from "./components/provider";

function App() {
        return (
                <Provider>
                        <Switch>
                                <Route path="/" component={Index} />
                                <Route path="/browse" component={Browse} />
                                <Route path="/admin" component={Admin} />
                        </Switch>
                </Provider>
        );
}

export default App;
