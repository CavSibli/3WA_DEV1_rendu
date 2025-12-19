import type { Dependencies } from "../store/dependencies";
import { createStore, type AppStore } from "../store/store";
import { AuthRepository } from "../auth/infrastructure/repositories/AuthRepository";
import { UserRepository } from "../user/infrastructure/repositories/UserRepository";

export class App {
    public dependencies: Dependencies;
    public store: AppStore;

    constructor() {
        this.dependencies = this.setupDependencies();
        this.store = createStore({ dependencies: this.dependencies })
    }

    setupDependencies(): Dependencies {
        // Injection des dépendances
        // Respect du principe Dependency Inversion (SOLID)
        // Les repositories sont injectés ici, permettant de les remplacer facilement
        // (utile pour les tests avec des mocks)
        return {
            authRepository: new AuthRepository(),
            userRepository: new UserRepository(),
        };
    }

}

export const app = new App();

