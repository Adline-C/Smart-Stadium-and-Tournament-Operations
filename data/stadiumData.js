/**
 * StadiumPulse AI - Structured FIFA World Cup 2026 Stadium Data
 * Central database for deterministic calculations, features, and SOPs.
 */

export const STADIUM_DATA = {
  gates: [
    { id: 'gate-a', name: 'Gate A (North)', status: 'Open', accessibility: 'Full (Ramp + Elevator)', waitTimeMinutes: 5, congestion: 'Green' },
    { id: 'gate-b', name: 'Gate B (East)', status: 'Open', accessibility: 'Standard', waitTimeMinutes: 20, congestion: 'Yellow' },
    { id: 'gate-c', name: 'Gate C (South - Accessible Main)', status: 'Open', accessibility: 'Full (Level Entry + Wide Gates)', waitTimeMinutes: 8, congestion: 'Green' },
    { id: 'gate-d', name: 'Gate D (West)', status: 'Slow', accessibility: 'Standard', waitTimeMinutes: 45, congestion: 'Red' }
  ],
  restrooms: [
    { id: 'restroom-1', name: 'Restroom Zone 1 (Upper West)', status: 'Available', type: 'All-Gender, Accessible', waitTimeMinutes: 2, congestion: 'Green' },
    { id: 'restroom-2', name: 'Restroom Zone 2 (Lower East)', status: 'Crowded', type: 'Male, Female, Accessible', waitTimeMinutes: 12, congestion: 'Yellow' },
    { id: 'restroom-3', name: 'Restroom Zone 3 (North Plaza)', status: 'Available', type: 'Male, Female, Accessible', waitTimeMinutes: 3, congestion: 'Green' },
    { id: 'restroom-4', name: 'Restroom Zone 4 (South Concourse)', status: 'Maintenance', type: 'All-Gender, Accessible', waitTimeMinutes: 99, congestion: 'Red' }
  ],
  foodCourts: [
    { id: 'food-1', name: 'Taco Goals & Turf', type: 'Mexican / Local', waitTimeMinutes: 5, status: 'Fast', crowdLevel: 'Low' },
    { id: 'food-2', name: 'Golden Boot Burgers', type: 'American / Halal', waitTimeMinutes: 25, status: 'Busy', crowdLevel: 'High' },
    { id: 'food-3', name: 'Pitchside Pizza', type: 'Italian / Vegetarian', waitTimeMinutes: 15, status: 'Moderate', crowdLevel: 'Medium' },
    { id: 'food-4', name: 'Eco-Bites Salads', type: 'Organic / Vegan', waitTimeMinutes: 4, status: 'Fast', crowdLevel: 'Low' }
  ],
  parkingLots: [
    { id: 'parking-blue', name: 'Lot Blue (West)', capacity: 1200, utilized: 1150, status: 'Almost Full', accessibility: '20 Spaces near Gate A' },
    { id: 'parking-green', name: 'Lot Green (East)', capacity: 800, utilized: 400, status: 'Spaces Available', accessibility: '15 Spaces near Gate B' },
    { id: 'parking-accessible', name: 'Lot Accessible (South)', capacity: 300, utilized: 120, status: 'Reservations Only', accessibility: '100% Accessible' }
  ],
  transitOptions: [
    { id: 'metro', name: 'FIFA Express Metro', type: 'Public', travelTimeMinutes: 25, congestion: 'Yellow', carbonEmissionsKg: 0.15, isAccessible: true },
    { id: 'shuttle', name: 'Eco-Electric Stadium Shuttle', type: 'Shuttle', travelTimeMinutes: 15, congestion: 'Green', carbonEmissionsKg: 0.05, isAccessible: true },
    { id: 'bus', name: 'City Bus Route 402', type: 'Public', travelTimeMinutes: 35, congestion: 'Red', carbonEmissionsKg: 0.30, isAccessible: true },
    { id: 'walk', name: 'Green Path Walkway', type: 'Walking', travelTimeMinutes: 40, congestion: 'Green', carbonEmissionsKg: 0.00, isAccessible: true },
    { id: 'car', name: 'Private Vehicle / Ride-hail', type: 'Private', travelTimeMinutes: 30, congestion: 'Red', carbonEmissionsKg: 2.40, isAccessible: false }
  ],
  volunteerSops: {
    wheelchair: {
      title: 'Wheelchair Support SOP',
      steps: [
        'Confirm the user requests transit support or has their own device.',
        'Locate the nearest designated accessible entrance (Gate C is highly recommended).',
        'Verify if a stadium escort chair is required; coordinate with the Accessibility Hub via Staff comms.',
        'Escort through designated ramps; avoid South Elevators (undergoing crowd filtering).',
        'Record the task completion in the Volunteer Companion app.'
      ],
      escalation: 'For physical assistance requests outside normal routes, contact Accessibility Lead at Extension 404.'
    },
    lost_child: {
      title: 'Lost Child / Separated Persons SOP',
      steps: [
        'Stay with the child/person at their current location; do NOT move them unless there is an immediate safety threat.',
        'Engage with a friendly demeanor, identify yourself as official FIFA Volunteer staff.',
        'Ask for name, parent/guardian phone number, and seat location if known.',
        'Immediately contact Stadium Operations Center (SOC) on Channel 2 with description (clothing, age, gender).',
        'Wait for the arrival of a Stadium Operations Officer and Police Escort. Do not hand the child to anyone claiming to be a parent without officer verification.'
      ],
      escalation: 'Alert Stadium Safety Command immediately if child is suspected of leaving gates.'
    },
    medical: {
      title: 'First Aid & Medical Emergency SOP',
      steps: [
        'Assess the scene for safety before approaching the victim.',
        'Call for a nearby Medical Volunteer or dial Emergency Dispatch (Channel 1) immediately stating Location, Nature of Emergency, and Conscious/Breathing status.',
        'Keep the victim calm, warm, and still. Do not administer food, drink, or medication.',
        'Clear the immediate crowd to create space for emergency responders.',
        'Delegate another volunteer to wait at the nearest concourse/gate marker to guide the paramedics.'
      ],
      escalation: 'Severe injuries, cardiac events, or unconsciousness require immediate activation of Stadium Medical Command.'
    },
    evacuation: {
      title: 'Emergency Evacuation SOP',
      steps: [
        'Remain calm. Speak in a loud, clear, and reassuring voice.',
        'Direct crowd flow away from the hazard toward the nearest designated emergency exits (marked green on columns).',
        'Ensure wheelchair users and those with mobility impairments are escorted to Safe Refuge Areas (Gate A/C vestibules).',
        'Do NOT allow use of elevators or escalators unless instructed by Safety Command.',
        'Perform a sweep of restrooms in your assigned sector if safe to do so.'
      ],
      escalation: 'Follow instructions from main PA system and field commanders without exception.'
    }
  }
};
