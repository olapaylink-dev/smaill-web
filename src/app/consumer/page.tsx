
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false;

interface SmaillUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  systemRole: string;
  status: string;
}

export default async function ConsumerDashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("smaill_token")?.value;

  console.log("Consumer session check:", {
    cookiePresent: Boolean(token),
  });

  if (!token) redirect("/login");

  const apiUrl = process.env.NEXT_PUBLIC_SMAILL_API_URL;

  if (!apiUrl) {
    throw new Error("SMAILL API URL is not configured.");
  }

  const response = await fetch(`${apiUrl}/api/auth/me`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  console.log("Consumer backend response:", {
    status: response.status,
    ok: response.ok,
  });

  if (response.status === 401 || response.status === 403) {
    redirect("/login");
  }

  if (!response.ok) {
    throw new Error("Unable to load your SMAILL profile.");
  }

  const data = await response.json();
  const user: SmaillUser = data.user;

  const initials = `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();

  return (
    <main className="min-h-screen bg-[#f5f7f5] text-gray-800">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-gray-100 bg-white px-6 py-7 md:flex">
          <a href="/" className="text-3xl font-extrabold tracking-tight text-green-800">
            SMAILL<span className="text-green-500">.</span>
          </a>

          <p className="mt-1 text-xs tracking-wide text-gray-400">
            PRODUCT IDENTITY PLATFORM
          </p>

          <div className="mt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Workspace
            </p>

            <nav className="space-y-2">
              <a href="#overview" className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 font-semibold text-green-800">
                <span>◈</span> Dashboard
              </a>
              <a href="#services" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-600 transition hover:bg-gray-50">
                <span>⌕</span> Verify a Product
              </a>
              <a href="#services" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-600 transition hover:bg-gray-50">
                <span>▣</span> My Products
              </a>
              <a href="#services" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-600 transition hover:bg-gray-50">
                <span>⇄</span> Ownership Transfers
              </a>
            </nav>
          </div>

          <div className="mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Account
            </p>
            <a href="#profile" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-600 transition hover:bg-gray-50">
              <span>◎</span> My Profile
            </a>
          </div>

          <div className="mt-auto rounded-2xl bg-[#f0f7f1] p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg">
              π
            </div>
            <h3 className="mt-3 font-bold text-gray-800">SMAILL + Pi Network</h3>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Bringing product identity and the Pi ecosystem together.
            </p>
            <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-700">
              Integration planned
            </span>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">

          {/* Top navigation */}
          <header className="sticky top-0 z-10 border-b border-gray-100 bg-white/90 backdrop-blur">
            <div className="flex items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
              <div>
                <a href="/" className="text-xl font-extrabold text-green-800 md:hidden">
                  SMAILL.
                </a>
                <p className="hidden text-sm text-gray-500 md:block">
                  Consumer workspace
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-semibold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-400">Consumer account</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
                  {initials}
                </div>
              </div>
            </div>

            <nav className="flex gap-5 overflow-x-auto px-5 pb-3 text-xs font-medium text-gray-500 md:hidden">
              <a href="#overview">Dashboard</a>
              <a href="#services">Products</a>
              <a href="#profile">Profile</a>
            </nav>
          </header>

          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

            {/* Welcome */}
            <section id="overview" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#14532d] via-[#166534] to-[#15803d] p-7 text-white shadow-lg sm:p-10">
              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-green-50">
                  YOUR PRODUCT JOURNEY STARTS HERE
                </span>

                <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                  Welcome back, {user.firstName}!
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-7 text-green-100 sm:text-base">
                  Discover the story behind every product. Verify authenticity,
                  follow ownership journeys and build confidence in what you buy.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#services"
                    className="rounded-xl bg-white-30 px-5 py-3 text-sm font-bold text-black transition hover:bg-green-40"
                  >
                    Explore services →
                  </a>
                  <a href="#profile" className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                    View my profile
                  </a>
                </div>
              </div>

              <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
              <div className="pointer-events-none absolute -bottom-32 right-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
            </section>

            {/* Overview cards */}
            <section className="mt-9">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">Your overview</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your SMAILL activity at a glance.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <OverviewCard symbol="▣" title="My Products" description="Your product collection" />
                <OverviewCard symbol="✓" title="Product Verification" description="Check product authenticity" />
                <OverviewCard symbol="⇄" title="Transfers" description="Ownership history" />
                <OverviewCard symbol="π" title="Pi Network" description="Pi ecosystem integration" />
              </div>
            </section>

            {/* Services */}
            <section id="services" className="mt-10">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">Explore SMAILL</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Tools designed to make product ownership more transparent.
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                <ServiceCard
                  symbol="⌕"
                  title="Verify a Product"
                  description="Check a product's identity and discover its authenticity information."
                  status="Coming soon"
                />
                <ServiceCard
                  symbol="▤"
                  title="My Products"
                  description="Keep track of products associated with your consumer account."
                  status="Coming soon"
                />
                <ServiceCard
                  symbol="⇄"
                  title="Ownership Transfers"
                  description="Explore the journey of product ownership and transfers."
                  status="Coming soon"
                />
              </div>
            </section>

            {/* Pi section */}
            <section className="mt-10 overflow-hidden rounded-2xl border border-orange-100 bg-white">
              <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                    SMAILL ECOSYSTEM
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-gray-900">
                    Building with Pi Network
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                    We are preparing SMAILL for Pi Network integration,
                    including Pi-based authentication and payment capabilities.
                  </p>
                  <span className="mt-4 inline-flex rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                    Integration in development
                  </span>
                </div>

                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-50 text-5xl font-bold text-orange-500">
                  π
                </div>
              </div>
            </section>

            {/* Profile */}
            <section id="profile" className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">My Profile</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Your personal account information.
                  </p>
                </div>
                <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  {user.status}
                </span>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <ProfileField label="First name" value={user.firstName} />
                <ProfileField label="Last name" value={user.lastName} />
                <ProfileField label="Email address" value={user.email} />
                <ProfileField label="Phone number" value={user.phone || "Not provided"} />
                <ProfileField label="Account type" value={user.systemRole} />
                <ProfileField label="Email verification" value={user.emailVerified ? "Verified" : "Not verified"} />
                <ProfileField label="Phone verification" value={user.phoneVerified ? "Verified" : "Not verified"} />
              </div>
            </section>

            <footer className="mt-12 border-t border-gray-200 py-7 text-center text-xs text-gray-400">
              © 2026 SMAILL. Product identity and ownership.
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}

function OverviewCard({
  symbol,
  title,
  description,
}: {
  symbol: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-xl font-bold text-green-700">
        {symbol}
      </div>
      <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
    </div>
  );
}

function ServiceCard({
  symbol,
  title,
  description,
  status,
}: {
  symbol: string;
  title: string;
  description: string;
  status: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl font-bold text-green-700">
        {symbol}
      </div>
      <h3 className="mt-5 font-bold text-gray-900">{title}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
        {description}
      </p>
      <div className="mt-5 border-t border-gray-100 pt-4">
        <span className="text-xs font-semibold text-green-700">{status}</span>
      </div>
    </div>
  );
}

function ProfileField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-b border-gray-100 pb-4">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="mt-2 break-words text-sm font-semibold text-gray-800">
        {value}
      </p>
    </div>
  );
}
