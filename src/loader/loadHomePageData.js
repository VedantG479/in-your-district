import followsDB from "../appwrite/followsDB"
import outingDB from "../appwrite/outingDB"
import store from "../store/store"

async function loadHomePageData() {
    const state = store.getState()
    const { isAuthenticated, userId } = state.auth
    const { location, lat, lon } = state.location
    let outings = []

    if (isAuthenticated) {
        const [myOuting, followingList] = await Promise.all(
            outingDB.getMyOutings(userId),
            followsDB.getFollowingUsers(userId)
        )

        const followingOutings = await outingDB.getFollowingsOutings(followingList)            
        outings = [...myOuting.rows, ...followingOutings.rows]

        if(location){
            const publicOutings = await outingDB.getPublicOutings({lat, lon}, followingList)
            outings = [...outings, ...publicOutings.rows]
        }

        return outings
    }
    else {
        if(location){
            const publicOutings = await outingDB.getPublicOutings({lat, lon}, [])
            outings = [...outings, ...publicOutings.rows]
        }

        return outings
    }
}

export default loadHomePageData