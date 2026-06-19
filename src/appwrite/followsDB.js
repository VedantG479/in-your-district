import { Client, ID, Query, TablesDB } from "appwrite";
import config from "../config/config";

class Follows{
    client = new Client()
    tablesDB

    constructor(){
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectID)
        this.tablesDB = new TablesDB(this.client)
    }

    async checkUserFollows(followerId, followingId){
        return this.tablesDB.listRows(
            config.appwriteDatabaseID, 
            config.appwriteFollowsTableID, 
            [
                Query.equal("followerId", followerId),
                Query.equal("followingId", followingId)
            ]
        )
    }

    async getFollowingUsers(userId){
        return this.tablesDB.listRows(
            config.appwriteDatabaseID, 
            config.appwriteFollowsTableID, 
            [
                Query.equal('followerId', userId)
            ]
        )
    }

    async followUser(followerId, followingId){
        try{
            const followRecord = await this.checkUserFollows(followerId, followingId)
            if(followRecord.total > 0)  throw new Response('already follow user: ', {status: 404})

            await this.tablesDB.createRow(
                config.appwriteDatabaseID, 
                config.appwriteFollowsTableID, 
                ID.unique(),
                {
                    followerId, 
                    followingId
                }
            )
        }
        catch(error){
            throw error
        }
    }

    async unFollowUser(followerId, followingId){
        try{
            const followRecord = await this.checkUserFollows(followerId, followingId)
            if(followRecord.total == 0) throw new Response('already does not follow user: ', {status: 404})
                
            await this.tablesDB.deleteRow(
                config.appwriteDatabaseID, 
                config.appwriteFollowsTableID, 
                followRecord.rows[0].$id
            )
        }
        catch(error){
            throw error
        }
    }
}

const followsDB = new Follows()
export default followsDB