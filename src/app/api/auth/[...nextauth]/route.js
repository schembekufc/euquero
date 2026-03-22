import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "MOCK_CLIENT_ID",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "MOCK_CLIENT_SECRET",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET || "minha_senha_super_secreta_de_teste",
  callbacks: {
    async signIn({ user, account, profile }) {
      if (process.env.GOOGLE_CLIENT_ID === undefined) {
        console.warn("NÃO HÁ CHAVES DO GOOGLE DEFINIDAS, PERMITINDO MOCK LOGIN")
      }
      return true
    },
  }
})

export { handler as GET, handler as POST }
