import {combineReducers} from 'redux'
import ApplicationDetailsReducer from './application.reducer'
import { IncrementReducer } from './increment.reducer'
import { FetchPostDetails } from './fetchpostDetails.reducer'

export const rootReducer=combineReducers({
   inc:IncrementReducer,
   appDetails:ApplicationDetailsReducer,
   fetchPostDetails:FetchPostDetails
})