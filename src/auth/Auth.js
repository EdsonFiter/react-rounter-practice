export const auth = {
    isAuthenticated: false,

    login(cb){
        this.isAuthenticated = true
        console.log(this.isAuthenticated)
        cb()
    },

    logout(cb){
        this.isAuthenticated = false
        console.log(this.isAuthenticated)
        cb()
    }
}