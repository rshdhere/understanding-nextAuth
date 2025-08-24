import 'dotenv/config'
import CredentialsProvider from "next-auth/providers/credentials"
import GitHubProvider from "next-auth/providers/github";
import NextAuth from "next-auth"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
        // The name to display on the sign in form (e.g. 'Sign in with...')
        name: 'username',
        // The credentials is used to generate a suitable form on the sign in page.
        // You can specify whatever fields you are expecting to be submitted.
        // e.g. domain, username, password, 2FA token, etc.
        // You can pass any HTML attribute to the <input> tag through the object.
        credentials: {
          username: { label: "Username", type: "text", placeholder: "billgates@microsoft.com" },
          password: { label: "Password", type: "password" }
        },
        async authorize(credentials, req) {
          
            const username = credentials?.username;
            const password = credentials?.password;

            // db check

            const user = {
                name: 'raashed',
                id: '1',
                username: 'md raashed'
            }

            if ( user ){
                return user
            } else {
                return null
            }
        }
      }),
    GitHubProvider({
        clientId: "rshdhere",
        clientSecret: "pwnefnepfin"
      })
    
  ],
  secret: process.env.NEXTAUTH_SECRET
})

export { handler as GET, handler as POST }