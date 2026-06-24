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

        const query = [
            Query.createdAfter(twentyFourHoursAgo),
            Query.orderAsc('$id'),
            Query.orderAsc('$createdAt')
        ]
        if(userIds.length > 0)  query.push(Query.notContains('creatorId', userIds))

        const outings = await this.tablesDB.listRows(
            config.appwriteDatabaseID,
            config.appwriteOutingsTableID,
            query
        )

        return outings.length == 0 ? outings : outings.rows
    }
}

const outingDB = new Outing()
export default outingDB