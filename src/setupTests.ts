/**
 * Configuration globale pour les tests Jest
 * 
 * Ce fichier est exécuté avant chaque test
 */
import "@testing-library/jest-dom";

// Polyfill pour TextEncoder/TextDecoder (nécessaire pour react-router-dom)
import { TextEncoder, TextDecoder } from "util";
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder as any;

// Mock pour les modules CSS si nécessaire
// jest.mock("identity-obj-proxy");

