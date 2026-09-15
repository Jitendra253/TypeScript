namespace UserNameSpace{
   export class Auth{
        login(){
            console.log("user login function");
        }
    }

   export function getList(){
        console.log("list of users",apiURL)
    }
    const apiURL = "www.gsg.com"
}

namespace AdminNameSpace{
   export class Auth{
        login(){
            console.log("user login function");
        }
    }

   export function getList(){
        console.log("list of users")
    }
}
var user8=new UserNameSpace.Auth()
user8.login();
UserNameSpace.getList();