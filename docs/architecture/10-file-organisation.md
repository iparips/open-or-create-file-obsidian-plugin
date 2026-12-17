# File Organisation

```
src/
├── main.ts                               # Plugin entry point
├── types.ts                              # Shared TypeScript types
├── command/                              # Command execution logic
│   ├── index.ts                          # What other packages may import
│   └── open-or-create/                   # Open-or-create feature
│       ├── commandCallback.ts            # Command handler
│       ├── pathSegmentBuilder.ts         # Date pattern replacement
│       ├── timeShift.ts                  # Time shift parsing
│       └── previous-note-candidate-finder/  # Previous note search
├── notes/                                # Note management
│   ├── index.ts                          # What other packages may import
│   ├── noteCreator.ts                    # High-level note operations
│   └── obsidianAdapter.ts                # Obsidian API abstraction
├── settings/                             # Settings management
│   ├── index.ts                          # What other packages may import
│   ├── common/                           # Shared settings infrastructure
│   │   ├── SettingsTab.ts                # Obsidian settings integration
│   │   ├── configureDefaultsAndValidateSettings.ts  # Settings init
│   │   ├── parseSettings.ts              # Settings parsing & migration
│   │   ├── components/                   # Shared UI components
│   │   │   ├── SettingsComponent.tsx     # Main settings entrypoint
│   │   │   ├── ActionsHeader.tsx         # Import/Export
│   │   │   ├── SettingInput.tsx          # Reusable input
│   │   │   ├── SettingToggle.tsx         # Reusable toggle
│   │   │   └── ValidationSummary.tsx     # Validation display
│   │   ├── hooks/                        # Preact hooks
│   │   │   ├── useSettings.ts            # Settings state management
│   │   │   ├── useValidatedSettings.ts   # Settings and their validation state
│   │   │   └── useSettingsReloaded.ts    # Subscribes to external reloads
│   │   └── validation/                   # Validation logic
│   │       ├── validateSettings.ts       # Top-level validation
│   │       ├── validateField.ts          # Field validation rules
│   │       ├── SettingsValidationOutcome.ts # Validation outcome
│   │       ├── validations.ts            # Reusable validators
│   │       └── typeGuards.ts             # Type guards
│   ├── open-or-create/                   # Open-or-create specific
│   │   ├── components/
│   │   │   ├── OpenOrCreateSettings.tsx  # Command list panel
│   │   │   ├── CommandCard.tsx           # Individual command UI
│   │   │   └── commandTextFields.ts      # Text field definitions for CommandCard
│   │   └── constants.ts                  # Default settings
│   └── archive/                          # Archive feature (future)
└── testUtils/                            # Test utilities, outside the plugin review scan
    ├── __mocks__/obsidian.ts             # Obsidian API mocks
    ├── obsidianDomGlobals.ts             # activeDocument and createEl for happy-dom
    ├── CommandConfigBuilder.ts           # Command config test builder
    └── SettingsBuilder.ts                # Settings test builder
```

Every folder under `src/` except `testUtils/` is a package. Code outside a package imports it through its `index.ts`, which names what it exposes. Code inside a package imports its files directly, never its own index. ESLint enforces both.
