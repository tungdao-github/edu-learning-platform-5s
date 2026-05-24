import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/courses'),
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() })),
}))

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

vi.mock('@servicestack/react', () => ({
  useAuth: vi.fn(() => ({ user: null, isAuthenticated: false, hasRole: vi.fn() })),
}))

import LmsShell from '@/components/lms/lms-shell'

describe('LmsShell', () => {
  it('renders children content', () => {
    render(
      <LmsShell>
        <p>Test child content</p>
      </LmsShell>
    )
    expect(screen.getByText('Test child content')).toBeTruthy()
  })

  it('renders the brand name at least once', () => {
    render(
      <LmsShell>
        <p>child</p>
      </LmsShell>
    )
    const brandElements = screen.getAllByText('DaiViet Learn')
    expect(brandElements.length).toBeGreaterThanOrEqual(1)
  })

  it('renders navigation items via getAllByText', () => {
    render(
      <LmsShell>
        <p>child</p>
      </LmsShell>
    )
    expect(screen.getAllByText('Dang hoc').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Giang vien').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Quan tri').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Blog').length).toBeGreaterThanOrEqual(1)
  })

  it('renders nav links via getAllByRole', () => {
    render(
      <LmsShell>
        <p>child</p>
      </LmsShell>
    )
    const links = screen.getAllByRole('link')
    const khoaHoc = links.filter(l => l.textContent === 'Khoa hoc')
    const dangHoc = links.filter(l => l.textContent === 'Dang hoc')
    const giangVien = links.filter(l => l.textContent === 'Giang vien')
    const quanTri = links.filter(l => l.textContent === 'Quan tri')
    const blog = links.filter(l => l.textContent === 'Blog')
    expect(khoaHoc.length).toBeGreaterThanOrEqual(1)
    expect(dangHoc.length).toBeGreaterThanOrEqual(1)
    expect(giangVien.length).toBeGreaterThanOrEqual(1)
    expect(quanTri.length).toBeGreaterThanOrEqual(1)
    expect(blog.length).toBeGreaterThanOrEqual(1)
  })

  it('renders footer with copyright', () => {
    render(
      <LmsShell>
        <p>child</p>
      </LmsShell>
    )
    expect(screen.getByText(/2026 DaiViet Learn/)).toBeTruthy()
  })

  it('renders account button in header', () => {
    render(
      <LmsShell>
        <p>child</p>
      </LmsShell>
    )
    const accountLinks = screen.getAllByText('Tai khoan')
    expect(accountLinks.length).toBeGreaterThanOrEqual(1)
  })

  it('renders all expected links', () => {
    render(
      <LmsShell>
        <p>child</p>
      </LmsShell>
    )
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
  })
})
