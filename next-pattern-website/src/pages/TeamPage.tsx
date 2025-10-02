import Header from '../components/Header'

const TeamPage = () => {
  const teamMembers = [
    {
      name: 'Oksana Niedzielski',
      title: 'Partner',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADthisPJNxSqIFT8fbKqx1VR8rlwcTcPdzbQM-x8F1qW0qm7Wtd8eFGUR8erN7ad5K-1F3H3r92o_0Ry9DFwNawMdukUMCQrD6z08RRi-sq7PPQ7YBiGVPp-xgs1ZteBdeUuXfqsScP5kZuuxLVrBVodq11wGk25LVf1EQAe-pq3wIfhvLW263TjoVmq58NNbHwhYNGP5YktNea_64dODmZ9OnZDeN02h31M-DAEuM068__VOjt3Ufy3ykBMLJrn0c_HNoUH2a94Tf'
    },
    {
      name: 'Louis Dumas',
      title: 'Partner',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAwOBw2K1_Oc6WfAPOp01jttKSEGZk3j3f_buw9FOMSEA38J_GAuXmGFteBx3kWBSlutAyJHf-1abm9TClNl2ToLHEkAtvkGeJWL9uD3qBKNcsykZQ6JIfMAtbWTyMo37o0ihXqJuAKEToG8hJjZoT0TVHaTgpZSEPoH8mxNaHHa4JBW834ZgMlyAOM4ns18iHaEX-t8KT6qlilp2P7TWO8r_1tWpiDD0o6tl3y9IJBlhFitnAP8D5HksYIkQhxBL8utn0dugEQ9J1'
    },
    {
      name: 'Valentin Nedelcu',
      title: 'Partner',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmkHH2H5d9DgrjKnOg-nJEhlQlrFSJhsM6snNxDGjFyN53YQNnFUIR6eQHSC4cOoAO7Pse8g0LvQvjSFhj1sdubSF1EOeeRIzySXApY0McK6_tQIGLukSZ9o40B8QbHYnwdmck_B6agIP5mrqAjLPSUDbpsFng9k48BVqobyBy090mhEira-tLmzTvXdFQEAsqqQ9Nf7igDFuntNX-gvZv3iRqY3fekr9ObxqJtpG2o3JgIyPnUEVIoEbfiG3-cvsDhXBILg6Jilx8'
    }
  ]

  return (
    <div className="bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="py-16 sm:py-24">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Meet Our Team
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              Our team of strategists, designers, and technologists are passionate about creating innovative solutions for our clients.
            </p>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <div key={member.name} className="space-y-4 text-center stagger-in" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
                <div
                  className="mx-auto h-40 w-40 rounded-full bg-cover bg-center shadow-lg"
                  style={{ backgroundImage: `url("${member.image}")` }}
                ></div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium">
                    {member.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Description */}
          <div className="mt-16 border-t border-gray-200 dark:border-gray-800 pt-12">
            <p className="max-w-3xl mx-auto text-center text-lg text-gray-600 dark:text-gray-300">
              We are a team of experienced professionals with a passion for helping businesses succeed. Our diverse backgrounds and expertise allow us to approach challenges from 
              multiple perspectives and develop creative, effective solutions. We are committed to building long-term relationships with our clients and delivering exceptional 
              results.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default TeamPage
