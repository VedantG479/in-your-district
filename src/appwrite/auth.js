import { Account, Client, ID } from "appwrite"
import config from "../config/config"

class AuthService{
    client = new Client()
    account

    constructor(){
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectID)
        this.account = new Account(this.client)
    }

    async createUser(name, email, password){
        try{
            const user = await this.account.create(
                ID.unique(), 
                email, 
                password, 
                name
            )
            if(user)    await this.loginUser(email, password) 
        }
        catch(error){
            throw error
        }
    }

    async loginUser(email, password){
        return this.account.createEmailPasswordSession(email, password)
    }

    async logoutUser(){
        return this.account.deleteSession('current')
    }

    async getCurrentUser(){
        try{
            const user = this.account.get()
            return user
        }
        catch(error){
            return null
        }
    }
}

const auth = new AuthService()
export default auth