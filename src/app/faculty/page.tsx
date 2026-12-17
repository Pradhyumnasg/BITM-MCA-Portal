import { Mail, Briefcase, ExternalLink } from "lucide-react";

// Using relative public paths so you can upload images to public/faculty later.
const facultyData = [
  {
    name: "Dr. Girish Kumar D",
    designation: "Professor & HOD",
    teachingExp: "18 Years",
    email: "girishkumar@bitm.edu.in",
    image: "/faculty/girish-kumar.jpg",
    website: "https://sites.google.com/view/drgirishkumard"
  },
  {
    name: "Dr. Hayath Ali",
    designation: "Associate Professor",
    teachingExp: "16 Years",
    email: "dr.hayathali@bitm.edu.in",
    image: "/faculty/hayath-ali.jpg",
    website: "https://sites.google.com/view/dr-sdn-hayathali/home"
  },
  {
    name: "Mrs. Sharvani",
    designation: "Asst Professor",
    teachingExp: "11 Years",
    email: "sharvani@bitm.edu.in",
    image: "/faculty/sharvani.jpg",
    website: "https://sites.google.com/view/prof-sharvaniv-bitm"
  },
  {
    name: "Mrs. Subhashree S",
    designation: "Asst Professor",
    teachingExp: "3 Years",
    email: "subhashree@bitm.edu.in",
    image: "/faculty/subhashree.jpg",
    website: "https://sites.google.com/view/prof-subhashree-d-c/about-faculty?authuser=0"
  },
  {
    name: "Mrs. Jennifer Mary S",
    designation: "Asst Professor",
    teachingExp: "8 Years",
    email: "jennifermary@bitm.edu.in",
    image: "/faculty/jennifer-mary.jpg",
    website: "https://sites.google.com/view/bitm-jennifermary"
  },
  {
    name: "Mr. Prakash Sarangamath",
    designation: "Asst Professor",
    teachingExp: "12 Years",
    email: "prakash@bitm.edu.in",
    image: "/faculty/prakash.jpg",
    website: "https://sites.google.com/view/prof-prakash-os-bitm"
  },
  {
    name: "Ms. MM Harshitha",
    designation: "Asst Professor",
    teachingExp: "3 Years",
    email: "harshitha@bitm.edu.in",
    image: "/faculty/mm-harshitha.jpg",
    website: "https://sites.google.com/view/mmharshitha-bitm"
  },
  {
    name: "Ms. Sreelakshmi Joshi",
    designation: "Asst Professor",
    teachingExp: "1 Year",
    email: "sreelakshmi.j@bitm.edu.in",
    image: "/faculty/sreelakshmi.jpg",
    website: "https://sites.google.com/view/bitm-sreelakshmijoshi"
  },
  {
    name: "Ms. Nida Fatima K",
    designation: "Asst Professor",
    teachingExp: "1 Year",
    email: "nidafatima@bitm.edu.in",
    image: "/faculty/nida-fatima.jpg",
    website: "https://sites.google.com/view/profnidafatimak"
  },
  {
    name: "Mr. Pradhyumn SG",
    designation: "Asst Professor & System Admin",
    teachingExp: "1 Year",
    email: "pradhyumn@bitm.edu.in",
    image: "/faculty/pradhyumn.jpg",
    website: "https://sites.google.com/view/asst-prof-pradhyumnsg/"
  },
];

const nonFacultyData = [
  {
    name: "Mr. Pavan Kumar",
    designation: "Instructor",
    teachingExp: "3 Years",
    email: "pavanym@bitm.edu.in",
    image: "/faculty/pavan-kumar.jpg",
  },
  {
    name: "Mr. Vamshi",
    designation: "Attender",
    teachingExp: "N/A",
    email: "vamshi@bitm.edu.in",
    image: "/faculty/vamshi.jpg",
  },
];

// Reusable Faculty Card Component
const FacultyCard = ({ name, designation, teachingExp, email, image, website }: any) => (
  <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-background shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="relative aspect-square overflow-hidden bg-background/80">
      <img
        src={image}
        alt={name}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col gap-1.5">
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 text-sm text-white hover:text-red-200"
        >
          <Mail className="h-4 w-4" />
          <span className="truncate">{email}</span>
        </a>
        {website && (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Google Site Website ↗</span>
          </a>
        )}
      </div>
    </div>
    <div className="flex flex-1 flex-col p-5">
      <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
        {name}
      </h3>
      <div className="mt-1 flex items-center justify-between">
        <span className="text-sm font-medium text-primary">
          {designation}
        </span>
      </div>
      {(teachingExp && teachingExp !== "N/A") && (
        <div className="mt-4 flex items-center justify-between gap-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 opacity-70" />
            <span>{teachingExp} Experience</span>
          </div>
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 bg-[#4338a0]/10 hover:bg-[#4338a0] text-primary hover:text-white rounded-lg transition-all"
              title="Open Google Site"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </div>
  </div>
);

export default function FacultyProfiles() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="portal-masthead bg-[#4338a0] relative py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Our Faculty
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Meet our experienced professors and researchers dedicated to shaping
            future tech leaders
          </p>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="mb-12 font-serif text-3xl font-bold text-center text-primary relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-[#4338a0]">
            Teaching Faculty
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {facultyData.map((faculty) => (
              <FacultyCard key={faculty.name} {...faculty} />
            ))}
          </div>
        </div>
      </section>

      {/* Non-Faculty Grid */}
      <section className="pb-16 md:pb-24 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="mb-12 font-serif text-3xl font-bold text-center text-primary relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-[#4338a0]">
            Non-Teaching Staff
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {nonFacultyData.map((staff) => (
              <FacultyCard key={staff.name} {...staff} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
