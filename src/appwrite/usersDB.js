import { Client, ID, Query, TablesDB } from "appwrite"
import config from "../config/config"

class Users{
    client = new Client()
    tablesDB

    constructor(){
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectID)
        this.tablesDB = new TablesDB(this.client)
    }

    async addUser(userId, username, email, phone){
        return this.tablesDB.createRow(
            config.appwriteDatabaseID, 
            config.appwriteUsersTableID, 
            userId, 
            {
                username, 
                email, 
                phone: Number(phone)
            }
        )
    }

    async getUser(userId){
        return this.tablesDB.getRow(
            config.appwriteDatabaseID, 
            config.appwriteUsersTableID, 
            userId
        )
    }

    async checkUserPublic(userId){
        try{
            const user = await this.getUser(userId)
            if(user.public) return true
            return false
        }
        catch(error){
            throw error
        }
    }

    async searchUser(username, userId){
        return this.tablesDB.listRows(
            config.appwriteDatabaseID, 
            config.appwriteUsersTableID, 
            [
                Query.startsWith('username',username),
                Query.limit(5),
                Query.notContains('$id', userId)
            ]
        )
    }
}

const usersDB = new Users()
export default usersDB