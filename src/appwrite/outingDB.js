import { Client, ID, Query, TablesDB } from "appwrite"
import config from "../config/config"
import usersDB from "./usersDB"

class Outing {
    client = new Client()
    tablesDB

    constructor() {
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectID)
        this.tablesDB = new TablesDB(this.client)
    }

    async addOuting(coordinates, creatorId, images) {
        return this.tablesDB.createRow(
            config.appwriteDatabaseID,
            config.appwriteOutingsTableID,
            ID.unique(),
            {
                coordinates,
                creatorId,
                images
            }
        )
    }

    async updateLikeCount(outingId, newCount) {
        return this.tablesDB.updateRow(
            config.appwriteDatabaseID,
            config.appwriteOutingsTableID,
            outingId,
            {
                "likeCount": newCount
            }
        )
    }

    async getMyOutings(userId) {
        const twentyFourHoursAgo = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        ).toISOString();

        return await this.tablesDB.listRows(
            config.appwriteDatabaseID,
            config.appwriteOutingsTableID,
            [
                Query.equal('creatorId', userId),
                Query.createdAfter(twentyFourHoursAgo),
                Query.orderAsc('$createdAt')
            ]
        )
    }

    async getFollowingsOutings(userIds) {
        const twentyFourHoursAgo = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        ).toISOString();

        let activeOutings = []
        for (const userId of userIds) {
            const outing = await this.tablesDB.listRows(
                config.appwriteDatabaseID,
                config.appwriteOutingsTableID,
                [
                    Query.contains('creatorId', userIds),
                    Query.createdAfter(twentyFourHoursAgo),
                    Query.orderAsc('$id'),
                    Query.orderAsc('$createdAt')
                ]
            )
            activeOutings = [...activeOutings, ...outing.rows]
        }

        return activeOutings
    }

    async getPublicOutings(coordinates, userIds) {
        const twentyFourHoursAgo = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        ).toISOString();

        let publicOutings = []
        const outings = await this.tablesDB.listRows(
            config.appwriteDatabaseID,
            config.appwriteOutingsTableID,
            [
                Query.notContains('creatorId', userIds),
                Query.createdAfter(twentyFourHoursAgo),
                Query.orderAsc('$id'),
                Query.orderAsc('$createdAt')
            ]
        )

        // for (const outing of outings) {
        //     try {
        //         const creator = await usersDB.getUser(outing.creatorId);
        //         if (creator.public) publicOutings.push(outing);
        //     }
        //     catch (error) {
        //         console.error(`Could not fetch creator ${outing.creatorId}`, error);
        //     }
        // }

        // publicOutings.sort((a, b) => {
        //     return getDistance(a.coordinates.lat, a.coordinates.lon, coordinates.lat, coordinates.lon) - getDistance(b.coordinates.lat, b.coordinates.lon, coordinates.lat, coordinates.lon)
        // })

        return publicOutings
    }
}

function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const rLat1 = lat1 * Math.PI / 180;
    const rLat2 = lat2 * Math.PI / 180;

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.sin(dLon / 2) * Math.sin(dLon / 2) *
        Math.cos(rLat1) * Math.cos(rLat2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

const outingDB = new Outing()
export default outingDB