import { JsonServiceClient } from "@servicestack/client"
import { Authenticate } from "@/lib/dtos"

const serverRoutePaths = [
    '/Identity',
    '/metadata',
    '/api',
    '/ui',
    '/chat',
    '/admin-ui',
    '/swagger',
    '/scalar',
]

export function isServerRoute(path: string) {
    return serverRoutePaths.some(x => path.startsWith(x))
}

export const Routes = {
    signin: (redirectTo?: string) => redirectTo ? `/signin?redirect=${redirectTo}` : `/signin`,
    forbidden: () => '/forbidden',
}

export const client = new JsonServiceClient()

// Load Metadata & Auth State on Startup
// This needs to be called on client side only
const MOCK_AUTH_KEY = 'lms_mock_auth'

export async function init() {
    if (typeof window === 'undefined') return

    const { useMetadata, authContext } = await import("@servicestack/react")
    const metadata = useMetadata(client)
    const authCtx = authContext()

    return await Promise.all([
        metadata.loadMetadata(),
        client.post(new Authenticate())
            .then(r => {
                localStorage.removeItem(MOCK_AUTH_KEY)
                authCtx.signIn(r)
            }).catch(() => {
                const mock = localStorage.getItem(MOCK_AUTH_KEY)
                if (mock) {
                    try { authCtx.signIn(JSON.parse(mock)) } catch { authCtx.signOut() }
                } else {
                    authCtx.signOut()
                }
            })
    ])
}

export function storeMockAuth(user: any) {
    localStorage.setItem(MOCK_AUTH_KEY, JSON.stringify(user))
}

export function clearMockAuth() {
    localStorage.removeItem(MOCK_AUTH_KEY)
}

export function getMockAuth() {
    if (typeof window === 'undefined') return null
    const mock = localStorage.getItem(MOCK_AUTH_KEY)
    return mock ? JSON.parse(mock) : null
}

export function getRedirect(searchParams: URLSearchParams | Record<string, string | string[] | undefined>) {
    const redirect = searchParams instanceof URLSearchParams
        ? searchParams.get('redirect')
        : searchParams['redirect']
    return redirect && Array.isArray(redirect)
        ? redirect[0]
        : redirect
}
