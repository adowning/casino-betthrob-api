# Database Seeding Strategy

This comprehensive seeding system creates realistic casino database content for development, testing, and investor demonstrations.

## 🚀 Quick Start

```bash
# Generate fabbrica files (if not already done)
npm run db:generate

# Run full seeding with realistic data
npm run db:seed

# Clean seeded data (for development)
npm run db:seed:clean

# Run minimal seeding for development
npm run db:seed:minimal

# Reset database completely
npm run db:reset
```

## 📊 What Gets Created

### **Base Infrastructure**

-   **4 Currencies**: USD, EUR, GBP, BRL with proper AG mapping
-   **Settings**: Default casino configuration with VIP levels and commission rates
-   **5 VIP Tiers**: Bronze through Diamond with realistic progression
-   **3 Bonus Campaigns**: Welcome, Slot, and Casino bonuses

### **Gaming Content**

-   **30+ Games**: Slots, Live Casino, Table Games with realistic RTP
-   **10+ Sports**: Various sports with betting markets
-   **8+ Providers**: Game providers with proper currency support
-   **AG Integration**: Categories and games with AG-specific mappings

### **User Ecosystem**

-   **10 Users**: Mix of casual, regular, and VIP players
-   **3 Affiliates**: Hierarchical structure (Master → Sub-affiliates)
-   **User Balances**: Realistic starting balances with turnover tracking
-   **Preferences**: User settings and notification preferences

### **Financial Activity**

-   **Historical Deposits**: 5-30 deposits per user per month
-   **Withdrawals**: 0-5 withdrawals per user per month (when balance allows)
-   **AG Payment Integration**: Complete ag_payin_logs and ag_payout_logs
-   **Transaction Records**: Complete audit trail for all financial activity

### **Gaming Behavior**

-   **Realistic Betting**: 80% RTP with proper variance
-   **Session Patterns**: Realistic gaming sessions with time-based activity
-   **Bonus Progression**: Automatic bonus calculation and status updates
-   **VIP Advancement**: Turnover-based level progression
-   **AG Casino Integration**: Complete bet/win flow following controller logic

## 🎯 Key Features

### **Realistic RTP (80%)**

-   Sophisticated RTP calculation engine
-   Session-based variance for realism
-   Long-term 80% return to player
-   Proper win/loss distribution

### **Business Logic Compliance**

-   Follows `ag-casino.controller.ts` patterns exactly
-   Implements `player-bonus.service.ts` bonus calculations
-   Uses `vipLevel-up-bonus.service.ts` for VIP progression
-   Maintains `balance.service.ts` financial accuracy

### **Affiliate System**

-   3-tier affiliate hierarchy
-   Realistic commission calculations
-   Proper referral tracking
-   Cron job integration ready

### **Time-Series Data**

-   1 year of historical activity
-   Realistic temporal patterns
-   Weekend vs weekday variations
-   Seasonal activity trends

## 🔧 Architecture

```
src/seed/
├── config/
│   └── constants.ts          # Configuration and constants
├── utils/
│   ├── date-utils.ts         # Date generation and manipulation
│   ├── rtp-utils.ts          # RTP calculation engine
│   └── random-data.ts        # @ngneat/falso integration
├── factories/
│   ├── base.factory.ts       # Core models (currencies, settings)
│   ├── user.factory.ts       # Users and affiliates
│   ├── gaming.factory.ts     # Games and providers
│   ├── financial.factory.ts  # Deposits, withdrawals, transactions
│   └── betting-simulation.factory.ts  # Gaming behavior engine
├── orchestrator.ts           # Main seeding coordination
└── index.ts                  # CLI entry point
```

## 📈 Data Quality

### **Referential Integrity**

-   All foreign key relationships maintained
-   Proper cascading deletes where applicable
-   Consistent ID references across all models

### **Realistic Patterns**

-   User behavior follows actual casino patterns
-   Financial transactions are economically sound
-   Gaming activity reflects real player engagement

### **Business Logic Validation**

-   Bonus calculations match service implementations
-   VIP progression follows defined thresholds
-   Balance updates maintain consistency

## 🎮 Gaming Simulation Details

### **Betting Engine**

```typescript
// Sophisticated RTP implementation
const outcome = RTPUtils.generateRTPOutcome(betAmount);
// Returns: { type: 'win' | 'loss', amount: number }

// Realistic session patterns
const session = await bettingEngine.simulateGamingSession(userId, gameId, availableGames, startTime, duration);
```

### **Bonus Integration**

-   Real-time bonus progress tracking
-   Automatic status progression (pending → active)
-   Proper wagering requirement calculations
-   Affiliate bonus triggers

### **VIP System**

-   Turnover-based level progression
-   Automatic level-up bonus creation
-   Affiliate commission calculations
-   Redis integration for performance

## 🚨 Usage Notes

### **Performance Considerations**

-   Large datasets may take several minutes to seed
-   RTP calculations are computationally intensive
-   Consider using `minimal` mode for development

### **Data Cleanup**

-   Always run `npm run db:seed:clean` before reseeding
-   Foreign key constraints may require specific deletion order
-   Use `npm run db:reset` for complete database refresh

### **Customization**

-   Modify `src/seed/config/constants.ts` for different data volumes
-   Adjust RTP targets in `src/seed/utils/rtp-utils.ts`
-   Customize user behavior in `src/seed/factories/user.factory.ts`

## 🔍 Monitoring and Validation

### **RTP Verification**

```bash
// Post-seeding RTP analysis
const rtpAnalysis = RTPUtils.verifyRTPAccuracy(betHistory);
console.log(`Actual RTP: ${rtpAnalysis.actualRTP}%`); // Should be ~80%
```

### **Data Integrity Checks**

-   Balance consistency across all transactions
-   Proper affiliate hierarchy relationships
-   Complete audit trails for all financial activity

### **Performance Metrics**

-   Total revenue and player value calculations
-   Affiliate commission accuracy
-   Bonus completion rates

## 🎯 Use Cases

### **Development**

-   Test application features with realistic data
-   Validate business logic with complex scenarios
-   Performance testing with substantial datasets

### **Investor Demonstrations**

-   Showcase platform capabilities
-   Demonstrate user engagement patterns
-   Highlight revenue generation potential

### **Testing**

-   Integration testing with realistic data flows
-   Performance testing under load
-   User experience validation

This seeding system provides **investor-ready data** that accurately represents real casino operations while maintaining the flexibility for development and testing needs.
