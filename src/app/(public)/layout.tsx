import { prisma } from "@/lib/prisma";
import PublicNavbar from "@/components/public/Navbar";
import PublicFooter from "@/components/public/Footer";
import { ScrollProgressBar } from "@/components/motion/MotionPrimitives";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });

  const footerSettings = settings ?? {
    companyName: "Atriowings Technologies",
    email: "info@atriowings.in",
    phone: "+91 8825948859",
    address:
      "No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil Nadu 600080.",
    footerDescription:
      "We are proud to offer a wide range of web development and digital marketing services to build brand recognition and ultimately serve your customers well.",
    twitterUrl: "https://x.com/atriowings",
    facebookUrl: "https://www.facebook.com/share/1EFt4L3q4p/",
    linkedinUrl:
      "https://www.linkedin.com/posts/atriowings_atriowings-atriowingstechnologies-business-activity-6910483218567741440-4G05/",
    instagramUrl: "https://www.instagram.com/atriowings.technologies/",
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollProgressBar />
      <PublicNavbar />
      <main className="flex-1 pt-20">{children}</main>
      <PublicFooter settings={footerSettings} />
    </div>
  );
}
