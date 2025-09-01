import { motion } from 'framer-motion';
import { ConnectionCard } from '@/components/ConnectionCard';
import { NetworkMap } from '@/components/NetworkMap';
import { HeroBanner } from '@/components/HeroBanner';
import { SectionHeader } from '@/components/SectionHeader';
import { Footer } from '@/components/Footer';

// Import generated avatars
import avatar1 from '@/assets/avatar-1.jpg';
import avatar2 from '@/assets/avatar-2.jpg';
import avatar3 from '@/assets/avatar-3.jpg';
import avatar4 from '@/assets/avatar-4.jpg';

const Index = () => {
  // Sample data for connection requests
  const connectionRequests = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'Senior Product Manager',
      company: 'TechCorp',
      avatar: avatar1,
    },
    {
      id: '2', 
      name: 'Michael Chen',
      title: 'Tech Lead',
      company: 'InnovateLabs',
      avatar: avatar2,
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      title: 'UX Design Director',
      company: 'DesignStudio',
      avatar: avatar3,
    },
  ];

  // Sample data for people suggestions
  const peopleSuggestions = [
    {
      id: '4',
      name: 'David Park',
      title: 'Software Engineer',
      company: 'StartupXYZ',
      location: 'San Francisco, CA',
      distance: '2.3 km',
      experience: '5+ years in Frontend Development',
      avatar: avatar4,
    },
    {
      id: '5',
      name: 'Lisa Thompson',
      title: 'Marketing Manager',
      company: 'GrowthCo',
      location: 'New York, NY',
      distance: '1.8 km',
      experience: '7+ years in Digital Marketing',
      avatar: avatar1,
    },
    {
      id: '6',
      name: 'James Wilson',
      title: 'Data Scientist',
      company: 'DataFlow Inc',
      location: 'Austin, TX',
      distance: '3.1 km',
      experience: '4+ years in Machine Learning',
      avatar: avatar2,
    },
  ];

  // Sample data for nearby people
  const nearbyPeople = [
    { id: '7', name: 'Alex Kim', avatar: avatar3, company: 'DevCorp', position: { top: '20%', left: '30%' } },
    { id: '8', name: 'Maria Lopez', avatar: avatar4, company: 'CloudTech', position: { top: '50%', left: '60%' } },
    { id: '9', name: 'Robert Brown', avatar: avatar1, company: 'AI Solutions', position: { top: '70%', left: '40%' } },
  ];

  // Sample data for recruiterss
  const recruiters = [
    {
      id: '10',
      name: 'Jennifer Walsh',
      title: 'Senior Technical Recruiter',
      company: 'TalentHub',
      experience: 'Specializing in Software Engineering roles',
      avatar: avatar2,
    },
    {
      id: '11',
      name: 'Mark Davis',
      title: 'Executive Recruiter', 
      company: 'LeadershipSearch',
      experience: 'C-level and VP positions',
      avatar: avatar3,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Grow Your Network Banner - Move to Top */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <HeroBanner />
          </motion.div>
        </section>

        {/* Connection Requests Section */}
        <section className="mb-12">
          <SectionHeader 
            title="Connection Requests" 
            showSeeAll 
            onSeeAll={() => console.log('See all requests')}
          />
          
          <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
            {connectionRequests.map((request, index) => (
              <ConnectionCard
                key={request.id}
                name={request.name}
                title={request.title}
                company={request.company}
                avatar={request.avatar}
                type="request"
                delay={index * 0.1}
                onAccept={() => console.log('Accept', request.name)}
                onDecline={() => console.log('Decline', request.name)}
                onChat={() => console.log('Chat with', request.name)}
              />
            ))}
          </div>
        </section>

        {/* People in Your Area Section */}
        <section className="mb-12">
          <SectionHeader 
            title="People in Your Area" 
            delay={0.2}
          />
          
          <div className="grid lg:grid-cols-2 gap-8">
            <NetworkMap people={nearbyPeople} />
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4"
            >
              {nearbyPeople.map((person, index) => (
                <motion.div
                  key={person.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="card-elegant p-4 flex items-center gap-4 hover:shadow-elegant transition-all duration-300"
                >
                  <div className="avatar-gradient-ring">
                    <img
                      src={person.avatar}
                      alt={person.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-heading">{person.name}</h4>
                    <p className="text-body-text text-sm">{person.company}</p>
                  </div>
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* People You May Know Section */}
        <section className="mb-12">
          <SectionHeader 
            title="People You May Know" 
            showSeeAll
            onSeeAll={() => console.log('See all suggestions')}
            delay={0.3}
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {peopleSuggestions.map((person, index) => (
              <ConnectionCard
                key={person.id}
                name={person.name}
                title={person.title}
                company={person.company}
                location={person.location}
                distance={person.distance}
                experience={person.experience}
                avatar={person.avatar}
                type="suggestion"
                delay={index * 0.1 + 0.4}
                onConnect={() => console.log('Connect with', person.name)}
              />
            ))}
          </div>
        </section>

        {/* Connect With Recruiters Section */}
        <section className="mb-12">
          <SectionHeader 
            title="Connect With Recruiters" 
            showSeeAll
            onSeeAll={() => console.log('See all recruiters')}
            delay={0.4}
          />
          
          <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
            {recruiters.map((recruiter, index) => (
              <ConnectionCard
                key={recruiter.id}
                name={recruiter.name}
                title={recruiter.title}
                company={recruiter.company}
                experience={recruiter.experience}
                avatar={recruiter.avatar}
                type="recruiter"
                delay={index * 0.1 + 0.5}
                onConnect={() => console.log('Connect with recruiter', recruiter.name)}
              />
            ))}
          </div>
        </section>

        {/* Recent Profile Viewers Section */}
        <section className="mb-12">
          <SectionHeader 
            title="Recent Profile Viewers" 
            showSeeAll
            onSeeAll={() => console.log('See all viewers')}
            delay={0.7}
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {peopleSuggestions.slice(0, 3).map((person, index) => (
              <ConnectionCard
                key={`viewer-${person.id}`}
                name={person.name}
                title={person.title}
                company={person.company}
                avatar={person.avatar}
                type="viewer"
                delay={index * 0.1 + 0.8}
                onConnect={() => console.log('Connect with viewer', person.name)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
