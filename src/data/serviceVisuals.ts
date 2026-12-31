import {
  Ban, Bot, Bug, CalendarClock, CircleHelp, Copy, CreditCard, Database, DoorOpen, Eye, FileQuestion, FileSpreadsheet,
  FileText, Fish, Gauge, HardDrive, Hourglass, KeyRound, Layers, Lightbulb, Lock, type LucideIcon, Mail, Map, Milestone,
  Printer, Puzzle, RefreshCw, ScanSearch, Server, Siren, Smartphone, TrendingUp, UserRound, UsersRound, Wrench,
} from 'lucide-react';
import type { PhotoKey } from './photos';

/** 3D objects in /public/images/3d as <name>-480.webp and <name>-960.webp, on a transparent background. */
export type ObjectName = 'ai' | 'cloud' | 'security' | 'software' | 'automation' | 'consulting';

/** Photos that also exist in a dark, red-toned version for full-width backgrounds. */
export type BandPhoto = Extract<
  PhotoKey,
  | 'aiLightFibres' | 'cloudCityGrid' | 'cyberTerminal' | 'codeScreen' | 'mobileRobot' | 'glassTower' | 'serverRack' | 'officeAtrium'
  | 'healthTheatre' | 'eduLibrary' | 'transportMotorway' | 'manuSparks' | 'financeTowers' | 'retailAisle' | 'charityHands' | 'firmLibrary'
  | 'solAiMesh' | 'solCloudSky' | 'solEnterpriseFacade' | 'solDigitalRoad' | 'solProcessGears' | 'solCustomPhone' | 'solSecureRack' | 'solIntegrationRails'
>;

export interface ServiceVisuals {
  object: ObjectName;
  /** Beside the list of capabilities. */
  side: PhotoKey;
  /** Behind the technologies, darkened. */
  band: BandPhoto;
  /** Above the benefits and the examples. */
  work: [PhotoKey, PhotoKey];
  /** One icon per business challenge, in the order of the texts. */
  challengeIcons: LucideIcon[];
}

/** Images of each service page. No photo appears on two service pages. */
export const SERVICE_VISUALS: Record<string, ServiceVisuals> = {
  'artificial-intelligence': {
    object: 'ai',
    side: 'aiLabArm',
    band: 'aiLightFibres',
    work: ['analyticsLaptop', 'aiRobotHand'],
    challengeIcons: [Lightbulb, FileText, Database, CircleHelp, Hourglass, Lock],
  },
  'cloud-computing': {
    object: 'cloud',
    side: 'cloudCables',
    band: 'cloudCityGrid',
    work: ['serverLights', 'cloudEngineer'],
    challengeIcons: [Server, Gauge, HardDrive, CreditCard, Wrench, UsersRound],
  },
  cybersecurity: {
    object: 'security',
    side: 'cyberFingerprint',
    band: 'cyberTerminal',
    work: ['controlRoom', 'cyberKey'],
    challengeIcons: [Eye, KeyRound, RefreshCw, Fish, FileQuestion, Siren],
  },
  'software-development': {
    object: 'software',
    side: 'codeDesk',
    band: 'codeScreen',
    work: ['webWireframes', 'mobileDashboard'],
    challengeIcons: [FileSpreadsheet, Copy, Bug, Puzzle, Smartphone, CalendarClock],
  },
  'business-process-automation': {
    object: 'automation',
    side: 'conveyorBoxes',
    band: 'mobileRobot',
    work: ['stickyFlow', 'controlWiring'],
    challengeIcons: [Mail, Copy, Bot, UserRound, ScanSearch, TrendingUp],
  },
  'it-consulting-digital-transformation': {
    object: 'consulting',
    side: 'glassMeetingRoom',
    band: 'glassTower',
    work: ['strategyPresentation', 'rackTesting'],
    challengeIcons: [Map, Ban, Layers, Printer, Milestone, DoorOpen],
  },
};
