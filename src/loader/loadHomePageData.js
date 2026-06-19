import followsDB from "../appwrite/followsDB"
import outingDB from "../appwrite/outingDB"
import store from "../store/store"

async function loadHomePageData(){
    const state = store.getState()
    const {isAuthenticated, userId} = state.auth
    //coordinates from store.  => pass to getPublicOutings

    //if is authenticated, fetch : my outing, following outings, public outings
    if(isAuthenticated){
        let outings = []
        
        const [myOuting, followingList, publicOutings] = await Promise.all(
            outingDB.getMyOutings(userId), 
            followsDB.getFollowingUsers(userId), 
            outingDB.getPublicOutings()
        )

        const followingOutings = await outingDB.getActiveOutings(followingList.rows)
        outings = [...myOuting.rows, ...followingOutings.rows, ...publicOutings.rows]
        return {
            followingList: followingList.rows, 
            outings
        }
    }

    //else, fetch : public outings
    const publicOutings = await outingDB.getPublicOutings()
    return {
        followingList: [], 
        outings: [] //publicOutings
    }
}

export default loadHomePageData