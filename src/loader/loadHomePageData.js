import followsDB from "../appwrite/followsDB"
import outingDB from "../appwrite/outingDB"
import usersDB from "../appwrite/usersDB"
import store from "../store/store"
import getDistance from "../utils/getDistance"

async function loadHomePageData() {
    const state = store.getState()
    const { isAuthenticated, userId } = state.auth
    const { lat, lon } = state.location
    let outings = []

    if (isAuthenticated) {
        const [myOuting, followingList] = await Promise.all([
            outingDB.getMyOutings(userId),
            followsDB.getFollowingUsers(userId)
        ])
        const followingIdList = followingList.rows.map(following => following.followingId)

        const followingOutings = await outingDB.getFollowingsOutings(followingIdList)        
        console.log(followingOutings)
        outings = [...myOuting.rows, ...followingOutings]

        const publicOutings = await outingDB.getPublicOutings({lat, lon}, followingIdList)

        await Promise.all(publicOutings.filter(async(publicOuting) => {
            const creator = await usersDB.getUser(publicOuting.creatorId)
            return creator.public
        }))

        publicOutings.sort((a, b) => {
            return getDistance(a.coordinates.lat, a.coordinates.lon, coordinates.lat, coordinates.lon) - getDistance(b.coordinates.lat, b.coordinates.lon, coordinates.lat, coordinates.lon)
        })

        outings = [...outings, ...publicOutings]

        outings = await Promise.all(outings.map(async(outing) => {
            const creator = await usersDB.getUser(outing.creatorId)
            return {...outing, creator: creator}
        }))

        return outings
    }
    else {
        const publicOutings = await outingDB.getPublicOutings({lat, lon}, []);
        outings = [...outings, ...publicOutings]

        outings = await Promise.all(outings.map(async(outing) => {
            const creator = await usersDB.getUser(outing.creatorId)
            return {...outing, creator: creator}
        }))

        return outings
    }
}

export default loadHomePageData