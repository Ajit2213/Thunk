import {createStore,applyMiddleware,combineReducers} from "redux";
import {thunk} from "redux-thunk";
import {composeWithDevTools} from "redux-devtools-extension"
import { userReducer } from "./reducer/userReducer";
const rootReducer=combineReducers({
    userList:userReducer,
});

const intialState={};
const middleware=[thunk];

const store=createStore(rootReducer,intialState,composeWithDevTools(applyMiddleware(...middleware)));

export default store;