import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function ConfirmPage({ params }: { params: { token: string } }) {
  return (
    <>
      <Header />

      <main className="bg-ivory py-16">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h1 className="text-4xl font-bold mb-6 text-graphite">
            Email Confirmation
          </h1>

          <div className="bg-white p-8 md:p-12 rounded shadow">
            <p className="text-lg text-slate mb-4">
              Email confirmation functionality coming in Milestone 2.
            </p>
            <p className="text-sm text-slate">
              Token: <code className="bg-ivory px-2 py-1 rounded">{params.token}</code>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
