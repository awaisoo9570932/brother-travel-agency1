<script setup>
import { ref, computed } from 'vue'
import {
  Compass,
  Plane,
  Car,
  FileCheck2,
  MoonStar,
  CheckCircle2,
  MessageCircle,
  Mail,
  Users,
  Calendar
} from 'lucide-vue-next'
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/agencyData.js'

const props = defineProps({
  initialService: {
    type: String,
    default: 'northern'
  }
})

const emit = defineEmits(['open-booking'])

const services = [
  { id: 'northern', label: 'Northern Tours', icon: Compass },
  { id: 'umrah', label: 'Umrah & Ziyarat', icon: MoonStar },
  { id: 'visa', label: 'Visa Consultancy', icon: FileCheck2 },
  { id: 'ticketing', label: 'Flights & Hotels', icon: Plane },
  { id: 'rentacar', label: 'Rent-a-Car', icon: Car }
]

const destinationOptions = {
  northern: ['Hunza Valley', 'Skardu & Shangrila', 'Swat & Kalam', 'Naran & Kaghan', 'Neelum Valley (Kashmir)'],
  umrah: ['14 Days Economy Umrah', '21 Days Economy Umrah', '7 Days 5-Star Haram-View', '14 Days 5-Star Haram-View'],
  visa: ['UAE (30/60 Days)', 'Saudi Arabia', 'Turkey', 'Baku (Azerbaijan)', 'Malaysia', 'Thailand', 'United Kingdom', 'Schengen Europe'],
  ticketing: ['Lahore → Jeddah / Madinah', 'Lahore → Dubai / Abu Dhabi', 'Lahore → London / Europe', 'Domestic (Skardu / Gilgit / Islamabad)', 'Worldwide Hotel + Insurance'],
  rentacar: ['Lahore Airport Pick & Drop', 'Lahore → Islamabad / Northern Tour', 'Corporate Executive Chauffeur', 'Group Coaster / Grand Cabin']
}

const tierOptions = {
  northern: ['Standard Family', 'Honeymoon Luxury', 'Corporate / VIP 4x4'],
  umrah: ['Economy Package', '5-Star Haram-View'],
  visa: ['Standard File Prep', 'Express Priority + Appointment'],
  ticketing: ['Best Economy Fare', 'Business + 5-Star Hotel + Insurance'],
  rentacar: ['Sedan (Corolla/Civic)', 'Family SUV (BR-V)', '4x4 Prado / Land Cruiser', 'Hiace / Coaster']
}

const selectedService = ref(props.initialService)
const selectedDestination = ref(destinationOptions[props.initialService][0])
const selectedTier = ref(tierOptions[props.initialService][0])
const travelers = ref(2)
const days = ref(5)
const departureCity = ref('Dubai Town, Lahore')
const travelerName = ref('')
const travelMonth = ref('Flexible / Next Month')

function selectService(id) {
  selectedService.value = id
  selectedDestination.value = destinationOptions[id][0]
  selectedTier.value = tierOptions[id][0]
}

const activeServiceLabel = computed(() => {
  return services.find((s) => s.id === selectedService.value)?.label || 'Custom Trip'
})

const includedPerks = computed(() => {
  const map = {
    northern: [
      'Private or luxury tour transport from Lahore',
      'Curated scenic hotels & daily breakfast',
      'Custom Family, Honeymoon, Group or Corporate schedule',
      '24/7 route & weather coordination'
    ],
    umrah: [
      'Official Umrah visa processing & documentation',
      'Confirmed return air tickets from Pakistan',
      'Makkah & Madinah hotel stay (Economy or Haram-View 5-Star)',
      'Guided Ziyarat transport between holy sites'
    ],
    visa: [
      'Complete documentation audit & cover letter drafting',
      'Embassy / VFS / BLS appointment scheduling',
      'Flight itinerary & hotel reservation support',
      'Transparent status updates on WhatsApp'
    ],
    ticketing: [
      'Instant fare comparison across major airlines',
      'Confirmed worldwide hotel reservations',
      'Embassy-compliant travel medical insurance',
      'Date change & baggage assistance'
    ],
    rentacar: [
      'Allama Iqbal Int’l Airport Lahore 24/7 pick & drop',
      'Clean, AC-equipped chauffeur-driven vehicles',
      'Intercity & Northern Areas experienced drivers',
      'Direct pickup from Dubai Town & across Lahore'
    ]
  }
  return map[selectedService.value] || map.northern
})

const summaryMessage = computed(() => {
  const namePart = travelerName.value.trim() ? `Name: ${travelerName.value.trim()}\n` : ''
  return (
    `Assalam-o-Alaikum Brother Travel Agency!\n` +
    `${namePart}` +
    `Service: ${activeServiceLabel.value}\n` +
    `Option: ${selectedDestination.value}\n` +
    `Tier / Vehicle: ${selectedTier.value}\n` +
    `Travelers: ${travelers.value} | Duration: ${days.value} Days\n` +
    `Pickup / City: ${departureCity.value}\n` +
    `Preferred Timing: ${travelMonth.value}\n` +
    `Please share the complete quote and schedule.`
  )
})

const whatsappLink = computed(() => buildWhatsAppUrl(summaryMessage.value))

const mailtoLink = computed(() => {
  const subject = `${activeServiceLabel.value} Inquiry - ${selectedDestination.value}`
  return `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryMessage.value)}`
})

function triggerModal() {
  emit('open-booking', {
    service: activeServiceLabel.value,
    destination: selectedDestination.value,
    tier: selectedTier.value,
    travelers: travelers.value,
    days: days.value,
    notes: summaryMessage.value
  })
}
</script>

<template>
  <div class="vue-planner">
    <div class="vue-planner__top">
      <div class="vue-planner__badge">
        <span class="pulse-dot"></span>
        <span>LIVE TRIP &amp; PACKAGE CONFIGURATOR · VUE 3 MODULE</span>
      </div>
      <div class="vue-planner__tabs" role="tablist" aria-label="Select travel service">
        <button
          v-for="srv in services"
          :key="srv.id"
          type="button"
          role="tab"
          :aria-selected="selectedService === srv.id"
          class="planner-tab"
          :class="{ 'is-active': selectedService === srv.id }"
          @click="selectService(srv.id)"
        >
          <component :is="srv.icon" :size="15" />
          <span>{{ srv.label }}</span>
        </button>
      </div>
    </div>

    <div class="vue-planner__grid">
      <div class="vue-planner__controls">
        <div class="field-group">
          <label class="field-label">Destination / Service Package</label>
          <div class="chip-grid">
            <button
              v-for="opt in destinationOptions[selectedService]"
              :key="opt"
              type="button"
              class="choice-chip"
              :class="{ 'is-selected': selectedDestination === opt }"
              @click="selectedDestination = opt"
            >
              {{ opt }}
            </button>
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Package Tier / Vehicle Class</label>
          <div class="chip-grid">
            <button
              v-for="tier in tierOptions[selectedService]"
              :key="tier"
              type="button"
              class="choice-chip"
              :class="{ 'is-selected': selectedTier === tier }"
              @click="selectedTier = tier"
            >
              {{ tier }}
            </button>
          </div>
        </div>

        <div class="field-row">
          <div class="field-box">
            <label class="field-label" for="vue-travelers">
              <Users :size="13" /> Travelers
            </label>
            <div class="stepper">
              <button type="button" @click="travelers = Math.max(1, travelers - 1)" aria-label="Decrease travelers">−</button>
              <span>{{ travelers }} {{ travelers === 1 ? 'Person' : 'People' }}</span>
              <button type="button" @click="travelers = Math.min(40, travelers + 1)" aria-label="Increase travelers">+</button>
            </div>
          </div>

          <div class="field-box">
            <label class="field-label" for="vue-days">
              <Calendar :size="13" /> Duration
            </label>
            <div class="stepper">
              <button type="button" @click="days = Math.max(1, days - 1)" aria-label="Decrease days">−</button>
              <span>{{ days }} {{ days === 1 ? 'Day' : 'Days' }}</span>
              <button type="button" @click="days = Math.min(30, days + 1)" aria-label="Increase days">+</button>
            </div>
          </div>
        </div>

        <div class="field-row">
          <div class="field-box">
            <label class="field-label" for="vue-name">Your Name (Optional)</label>
            <input
              id="vue-name"
              v-model="travelerName"
              type="text"
              class="bento-input"
              placeholder="e.g. Hamza Tariq"
            />
          </div>
          <div class="field-box">
            <label class="field-label" for="vue-city">Departure / Pickup Point</label>
            <input
              id="vue-city"
              v-model="departureCity"
              type="text"
              class="bento-input"
              placeholder="Dubai Town, Lahore"
            />
          </div>
        </div>
      </div>

      <aside class="vue-planner__summary">
        <div class="summary-header">
          <span class="summary-kicker">INSTANT BRIEF</span>
          <h4>{{ selectedDestination }}</h4>
          <p>{{ activeServiceLabel }} · {{ selectedTier }}</p>
        </div>

        <div class="summary-metrics">
          <div>
            <span>Group Size</span>
            <strong>{{ travelers }} {{ travelers === 1 ? 'Traveler' : 'Travelers' }}</strong>
          </div>
          <div>
            <span>Trip Span</span>
            <strong>{{ days }} {{ days === 1 ? 'Day' : 'Days' }}</strong>
          </div>
          <div>
            <span>Office Desk</span>
            <strong>Dubai Town, LHR</strong>
          </div>
        </div>

        <ul class="summary-perks">
          <li v-for="perk in includedPerks" :key="perk">
            <CheckCircle2 :size="15" />
            <span>{{ perk }}</span>
          </li>
        </ul>

        <div class="summary-actions">
          <a
            :href="whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-dark-pill btn-full"
          >
            <span class="btn-icon-circle">
              <MessageCircle :size="14" />
            </span>
            <span>WHATSAPP QUOTE · {{ BUSINESS_INFO.whatsappDisplay }}</span>
          </a>

          <div class="summary-secondary-row">
            <button type="button" class="btn-soft-pill" @click="triggerModal">
              Customize &amp; Callback
            </button>
            <a :href="mailtoLink" class="btn-soft-pill">
              <Mail :size="14" />
              <span>Email Brief</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
