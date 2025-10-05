import { definegamesFactory } from '../../__generated__/fabbrica';
import { definesportsFactory } from '../../__generated__/fabbrica';
import { defineprovidersFactory } from '../../__generated__/fabbrica';
import { defineag_gamesFactory } from '../../__generated__/fabbrica';
import { defineag_categoriesFactory } from '../../__generated__/fabbrica';
import { Prisma } from '../../prisma';
import { SEEDING_CONFIG, CURRENCY_MAPPING } from '../config/constants';
import { RandomData } from '../utils/random-data';

/**
 * Gaming factory definitions for games, providers, and categories
 * Creates realistic gaming content with proper AG integration
 */

export const gamesFactory = definegamesFactory({
  defaultData: (ctx) => {
    const gameTypes = ['SLOT', 'LIVE_CASINO', 'TABLE_GAMES', 'SPORT_BOOK'];
    const gameType = gameTypes[ctx.seq % gameTypes.length];

    const gameNames = {
      SLOT: [
        'Sweet Bonanza', 'Gates of Olympus', 'Book of Dead', 'Starburst',
        'Gonzo\'s Quest', 'Mega Moolah', 'Wolf Gold', 'Reactoonz'
      ],
      LIVE_CASINO: [
        'Lightning Roulette', 'Crazy Time', 'Monopoly Live', 'Deal or No Deal',
        'Blackjack Live', 'Baccarat Live', 'Casino Hold\'em'
      ],
      TABLE_GAMES: [
        'European Roulette', 'American Blackjack', 'Baccarat', 'Poker',
        'Craps', 'Sic Bo', 'Dragon Tiger'
      ],
      SPORT_BOOK: [
        'Football', 'Basketball', 'Tennis', 'Baseball', 'Soccer', 'Hockey'
      ]
    };

    const gameName = gameNames[gameType as keyof typeof gameNames][ctx.seq % 8];

    return {
      game_code: `GAME_${String(ctx.seq).padStart(4, '0')}`,
      game_name: gameName,
      game_type: gameType,
      image_url: `https://cdn.example.com/games/${gameType.toLowerCase()}/${gameName.toLowerCase().replace(/\s+/g, '_')}.jpg`,
      own_img: `${gameName.toLowerCase().replace(/\s+/g, '_')}.jpg`,
      product_id: ctx.seq,
      product_code: 1000 + ctx.seq,
      support_currency: gameType === 'SLOT' ? ['USD', 'EUR', 'GBP'] : ['USD'],
      status: 'active',
      state: true,
      recommend: ctx.seq <= 5, // First 5 games are recommended
      order: ctx.seq,
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

export const sportsFactory = definesportsFactory({
  defaultData: (ctx) => {
    const sportTypes = [
      { name: 'Football', type: 'BALL', provider: 'sports_provider' },
      { name: 'Basketball', type: 'BALL', provider: 'sports_provider' },
      { name: 'Tennis', type: 'BALL', provider: 'sports_provider' },
      { name: 'Baseball', type: 'BALL', provider: 'sports_provider' }
    ];

    const sportData = sportTypes[ctx.seq % sportTypes.length];

    return {
      image: `${sportData.name.toLowerCase()}.png`,
      provider: sportData.provider,
      game_type: sportData.type,
      product_title: `${sportData.name} Betting`,
      provider_id: ctx.seq,
      product_id: ctx.seq,
      product_code: 2000 + ctx.seq,
      currency: ['USD', 'EUR', 'GBP'],
      status: 'active',
      state: true,
      order: ctx.seq,
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

export const providersFactory = defineprovidersFactory({
  defaultData: (ctx) => {
    const providers = [
      { name: 'Pragmatic Play', gameType: 'SLOT' },
      { name: 'Evolution Gaming', gameType: 'LIVE_CASINO' },
      { name: 'NetEnt', gameType: 'SLOT' },
      { name: 'Playtech', gameType: 'TABLE_GAMES' },
      { name: 'Microgaming', gameType: 'SLOT' }
    ];

    const providerData = providers[ctx.seq % providers.length];

    return {
      provider: providerData.name,
      provider_id: ctx.seq,
      product_id: ctx.seq,
      product_code: 3000 + ctx.seq,
      game_type: providerData.gameType,
      product_title: `${providerData.name} Games`,
      currency: ['USD', 'EUR', 'GBP', 'BRL'],
      status: 'active',
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

/**
 * AG-specific game and category factories
 */
export const agGamesFactory = defineag_gamesFactory({
  defaultData: (ctx) => {
    const categories = ['SLOT', 'LIVE_CASINO', 'TABLE_GAMES'];
    const category = categories[ctx.seq % categories.length];

    const gameNames = {
      SLOT: [
        'Sweet Bonanza', 'Gates of Olympus', 'Book of Dead', 'Starburst',
        'Gonzo\'s Quest', 'Mega Moolah', 'Wolf Gold', 'Reactoonz'
      ],
      LIVE_CASINO: [
        'Lightning Roulette', 'Crazy Time', 'Monopoly Live', 'Blackjack Live'
      ],
      TABLE_GAMES: [
        'European Roulette', 'Blackjack', 'Baccarat', 'Poker'
      ]
    };

    const gameName = gameNames[category as keyof typeof gameNames][ctx.seq % 4];

    return {
      game_name: gameName,
      game_code: `AG_${String(ctx.seq).padStart(4, '0')}`,
      game_type: category,
      category_code: `CAT_${category}`,
      status: 1, // Active status
      state: true,
      order: ctx.seq,
      recommend: ctx.seq <= 3, // First 3 games recommended
      own_img: `${gameName.toLowerCase().replace(/\s+/g, '_')}.jpg`,
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

export const agCategoriesFactory = defineag_categoriesFactory({
  defaultData: (ctx) => {
    const categories = [
      { name: 'Hot Slots', code: 'HOT_SLOTS' },
      { name: 'Live Casino', code: 'LIVE_CASINO' },
      { name: 'Table Games', code: 'TABLE_GAMES' },
      { name: 'New Games', code: 'NEW_GAMES' },
      { name: 'Jackpot Games', code: 'JACKPOT' }
    ];

    const category = categories[ctx.seq % categories.length];

    return {
      category_name: category.name,
      category_code: category.code,
      status: 'active',
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

/**
 * Helper function to create games with AG currency mapping
 */
export async function createGamesWithAGMapping(games: Array<{
  name: string;
  type: string;
  category: string;
  currencies: string[];
}>) {
  const createdGames = [];

  for (const gameData of games) {
    // Map currencies to AG format
    const agCurrencies = gameData.currencies
      .map(currency => CURRENCY_MAPPING[currency as keyof typeof CURRENCY_MAPPING])
      .filter(Boolean);

    const game = await gamesFactory.create({
      game_code: `GAME_${gameData.name.replace(/\s+/g, '_').toUpperCase()}`,
      game_name: gameData.name,
      game_type: gameData.type,
      support_currency: gameData.currencies,
      status: 'active',
      state: true,
      recommend: Math.random() > 0.7, // 30% chance of being recommended
      order: Math.floor(Math.random() * 100)
    });

    createdGames.push(game);
  }

  return createdGames;
}

/**
 * Helper function to create AG games with proper category relationships
 */
export async function createAGGamingContent() {
  // Create AG categories first
  const categories = [];
  for (let i = 0; i < 5; i++) {
    const category = await agCategoriesFactory.create();
    categories.push(category);
  }

  // Create AG games for each category
  const games = [];
  for (const category of categories) {
    for (let i = 0; i < 10; i++) {
      const game = await agGamesFactory.create({
        category_code: category.category_code,
        game_name: `Game ${i + 1} in ${category.category_name}`,
        game_code: `${category.category_code}_${String(i + 1).padStart(3, '0')}`,
        game_type: category.category_code.includes('SLOT') ? 'SLOT' : 'LIVE_CASINO',
        status: 1,
        state: true,
        order: i,
        recommend: i < 3 // First 3 games in each category are recommended
      });

      games.push(game);
    }
  }

  return { categories, games };
}

/**
 * Trait for creating popular/high-RTP games
 */
export const createPopularGames = definegamesFactory({
  defaultData: (ctx) => {
    const popularGames = [
      { name: 'Sweet Bonanza', type: 'SLOT', rtp: 96.51 },
      { name: 'Gates of Olympus', type: 'SLOT', rtp: 96.50 },
      { name: 'Book of Dead', type: 'SLOT', rtp: 96.21 },
      { name: 'Starburst', type: 'SLOT', rtp: 96.09 },
      { name: 'Lightning Roulette', type: 'LIVE_CASINO', rtp: 97.30 }
    ];

    const gameData = popularGames[ctx.seq % popularGames.length];

    return {
      game_code: `POP_${String(ctx.seq).padStart(4, '0')}`,
      game_name: gameData.name,
      game_type: gameData.type,
      image_url: `https://cdn.example.com/popular/${gameData.name.toLowerCase().replace(/\s+/g, '_')}.jpg`,
      support_currency: ['USD', 'EUR', 'GBP'],
      status: 'active',
      state: true,
      recommend: true, // All popular games are recommended
      order: ctx.seq,
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

/**
 * Trait for creating sports with realistic odds
 */
export const createSportsWithOdds = definesportsFactory({
  defaultData: (ctx) => {
    const sports = [
      { name: 'Football', type: 'BALL', minOdds: 1.01, maxOdds: 100.0 },
      { name: 'Basketball', type: 'BALL', minOdds: 1.01, maxOdds: 50.0 },
      { name: 'Tennis', type: 'BALL', minOdds: 1.01, maxOdds: 30.0 },
      { name: 'Baseball', type: 'BALL', minOdds: 1.01, maxOdds: 20.0 }
    ];

    const sportData = sports[ctx.seq % sports.length];

    return {
      image: `${sportData.name.toLowerCase()}.png`,
      provider: 'sports_provider',
      game_type: sportData.type,
      product_title: `${sportData.name} Betting`,
      provider_id: ctx.seq,
      product_id: ctx.seq,
      product_code: 2000 + ctx.seq,
      currency: ['USD', 'EUR', 'GBP'],
      status: 'active',
      state: true,
      order: ctx.seq,
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});