var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  achievements: () => achievements,
  boosts: () => boosts,
  insertAchievementSchema: () => insertAchievementSchema,
  insertBoostSchema: () => insertBoostSchema,
  insertMiningSessionSchema: () => insertMiningSessionSchema,
  insertReferralSchema: () => insertReferralSchema,
  insertScratchCardSchema: () => insertScratchCardSchema,
  insertSpinRecordSchema: () => insertSpinRecordSchema,
  insertTransactionSchema: () => insertTransactionSchema,
  insertUserProfileSchema: () => insertUserProfileSchema,
  insertUserSchema: () => insertUserSchema,
  miningSession: () => miningSession,
  referrals: () => referrals,
  scratchCards: () => scratchCards,
  spinRecords: () => spinRecords,
  transactions: () => transactions,
  userProfiles: () => userProfiles,
  users: () => users
});
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  country: text("country"),
  avatar: text("avatar"),
  joinedAt: timestamp("joined_at").notNull().default(sql`now()`)
});
var userProfiles = pgTable("user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique(),
  balance: real("balance").notNull().default(0),
  energy: integer("energy").notNull().default(100),
  maxEnergy: integer("max_energy").notNull().default(100),
  streak: integer("streak").notNull().default(0),
  lastLogin: timestamp("last_login").notNull().default(sql`now()`),
  miningSpeed: real("mining_speed").notNull().default(10),
  miningMultiplier: real("mining_multiplier").notNull().default(1),
  lastEnergyRefill: timestamp("last_energy_refill").notNull().default(sql`now()`),
  totalMined: real("total_mined").notNull().default(0)
});
var transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  amount: real("amount").notNull(),
  type: text("type").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`)
});
var referrals = pgTable("referrals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  referrerId: varchar("referrer_id").notNull(),
  referredId: varchar("referred_id").notNull(),
  referralCode: text("referral_code").notNull(),
  rewardClaimed: boolean("reward_claimed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().default(sql`now()`)
});
var spinRecords = pgTable("spin_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  reward: real("reward").notNull(),
  spinDate: timestamp("spin_date").notNull().default(sql`now()`)
});
var scratchCards = pgTable("scratch_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  reward: real("reward").notNull(),
  isScratched: boolean("is_scratched").notNull().default(false),
  scratchedAt: timestamp("scratched_at"),
  cardType: text("card_type").notNull()
});
var achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  achievementKey: text("achievement_key").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  reward: real("reward").notNull(),
  isCompleted: boolean("is_completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  progress: integer("progress").notNull().default(0),
  target: integer("target").notNull()
});
var boosts = pgTable("boosts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  boostType: text("boost_type").notNull(),
  multiplier: real("multiplier").notNull(),
  duration: integer("duration").notNull(),
  startedAt: timestamp("started_at").notNull().default(sql`now()`),
  expiresAt: timestamp("expires_at").notNull(),
  isActive: boolean("is_active").notNull().default(true)
});
var miningSession = pgTable("mining_session", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  startedAt: timestamp("started_at").notNull().default(sql`now()`),
  endsAt: timestamp("ends_at").notNull(),
  coinsPerHour: real("coins_per_hour").notNull(),
  isActive: boolean("is_active").notNull().default(true)
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true
});
var insertUserProfileSchema = createInsertSchema(userProfiles).omit({
  id: true
});
var insertSpinRecordSchema = createInsertSchema(spinRecords).omit({
  id: true,
  spinDate: true
});
var insertScratchCardSchema = createInsertSchema(scratchCards).omit({
  id: true,
  scratchedAt: true
});
var insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true,
  completedAt: true
});
var insertBoostSchema = createInsertSchema(boosts).omit({
  id: true,
  startedAt: true
});
var insertMiningSessionSchema = createInsertSchema(miningSession).omit({
  id: true,
  startedAt: true
});
var insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true
});
var insertReferralSchema = createInsertSchema(referrals).omit({
  id: true,
  createdAt: true
});

// server/db.ts
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
neonConfig.webSocketConstructor = ws;
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?"
  );
}
var pool = new Pool({ connectionString: process.env.DATABASE_URL });
var db = drizzle({ client: pool, schema: schema_exports });

// server/storage.ts
import { eq, and, desc } from "drizzle-orm";
var DatabaseStorage = class {
  async getUser(id) {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || void 0;
  }
  async getUserByUsername(username) {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || void 0;
  }
  async createUser(insertUser) {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }
  async getUserProfile(userId) {
    const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId));
    return profile || void 0;
  }
  async createUserProfile(insertProfile) {
    const [profile] = await db.insert(userProfiles).values(insertProfile).returning();
    return profile;
  }
  async updateUserProfile(userId, updates) {
    const [profile] = await db.update(userProfiles).set(updates).where(eq(userProfiles.userId, userId)).returning();
    return profile || void 0;
  }
  async getSpinRecords(userId) {
    return await db.select().from(spinRecords).where(eq(spinRecords.userId, userId));
  }
  async createSpinRecord(insertRecord) {
    const [record] = await db.insert(spinRecords).values(insertRecord).returning();
    return record;
  }
  async getLastSpinRecord(userId) {
    const [record] = await db.select().from(spinRecords).where(eq(spinRecords.userId, userId)).orderBy(desc(spinRecords.spinDate)).limit(1);
    return record || void 0;
  }
  async getScratchCards(userId) {
    return await db.select().from(scratchCards).where(eq(scratchCards.userId, userId));
  }
  async getScratchCard(cardId) {
    const [card] = await db.select().from(scratchCards).where(eq(scratchCards.id, cardId));
    return card || void 0;
  }
  async createScratchCard(insertCard) {
    const [card] = await db.insert(scratchCards).values(insertCard).returning();
    return card;
  }
  async scratchCard(cardId) {
    const [card] = await db.update(scratchCards).set({ isScratched: true, scratchedAt: /* @__PURE__ */ new Date() }).where(eq(scratchCards.id, cardId)).returning();
    return card || void 0;
  }
  async getAchievements(userId) {
    return await db.select().from(achievements).where(eq(achievements.userId, userId));
  }
  async createAchievement(insertAchievement) {
    const [achievement] = await db.insert(achievements).values(insertAchievement).returning();
    return achievement;
  }
  async updateAchievement(id, updates) {
    const [achievement] = await db.update(achievements).set(updates).where(eq(achievements.id, id)).returning();
    return achievement || void 0;
  }
  async getBoosts(userId) {
    return await db.select().from(boosts).where(eq(boosts.userId, userId));
  }
  async createBoost(insertBoost) {
    const [boost] = await db.insert(boosts).values(insertBoost).returning();
    return boost;
  }
  async deactivateBoost(id) {
    await db.update(boosts).set({ isActive: false }).where(eq(boosts.id, id));
  }
  async getMiningSession(userId) {
    const [session] = await db.select().from(miningSession).where(and(eq(miningSession.userId, userId), eq(miningSession.isActive, true))).limit(1);
    return session || void 0;
  }
  async createMiningSession(insertSession) {
    const [session] = await db.insert(miningSession).values(insertSession).returning();
    return session;
  }
  async updateMiningSession(id, updates) {
    const [session] = await db.update(miningSession).set(updates).where(eq(miningSession.id, id)).returning();
    return session || void 0;
  }
  async updateUser(id, updates) {
    const [user] = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return user || void 0;
  }
  async getTransactions(userId) {
    return await db.select().from(transactions).where(eq(transactions.userId, userId)).orderBy(desc(transactions.createdAt));
  }
  async createTransaction(insertTransaction) {
    const [transaction] = await db.insert(transactions).values(insertTransaction).returning();
    return transaction;
  }
  async getReferrals(userId) {
    return await db.select().from(referrals).where(eq(referrals.referrerId, userId));
  }
  async createReferral(insertReferral) {
    const [referral] = await db.insert(referrals).values(insertReferral).returning();
    return referral;
  }
  async getReferralByCode(code) {
    const [referral] = await db.select().from(referrals).where(eq(referrals.referralCode, code)).limit(1);
    return referral || void 0;
  }
  async getUserByReferralCode(referrerId) {
    const [user] = await db.select().from(users).where(eq(users.id, referrerId)).limit(1);
    return user || void 0;
  }
};
var storage = new DatabaseStorage();

// server/websocket.ts
import { WebSocketServer, WebSocket } from "ws";
var WebSocketManager = class {
  wss = null;
  clients = /* @__PURE__ */ new Map();
  initialize(server) {
    this.wss = new WebSocketServer({ server, path: "/ws" });
    this.wss.on("connection", (ws2) => {
      let currentUserId = null;
      ws2.on("message", (message) => {
        try {
          const data = JSON.parse(message.toString());
          if (data.type === "auth" && data.userId) {
            const userId = data.userId;
            currentUserId = userId;
            if (!this.clients.has(userId)) {
              this.clients.set(userId, /* @__PURE__ */ new Set());
            }
            const userClients = this.clients.get(userId);
            if (userClients) {
              userClients.add({ ws: ws2, userId });
            }
            ws2.send(JSON.stringify({ type: "auth_success", userId }));
          }
        } catch (error) {
          console.error("WebSocket message error:", error);
        }
      });
      ws2.on("close", () => {
        if (currentUserId) {
          const userClients = this.clients.get(currentUserId);
          if (userClients) {
            userClients.forEach((client) => {
              if (client.ws === ws2) {
                userClients.delete(client);
              }
            });
            if (userClients.size === 0) {
              this.clients.delete(currentUserId);
            }
          }
        }
      });
    });
  }
  broadcast(userId, event, data) {
    const userClients = this.clients.get(userId);
    if (userClients) {
      const message = JSON.stringify({ type: event, data });
      userClients.forEach(({ ws: ws2 }) => {
        if (ws2.readyState === WebSocket.OPEN) {
          ws2.send(message);
        }
      });
    }
  }
  broadcastToAll(event, data) {
    const message = JSON.stringify({ type: event, data });
    this.wss?.clients.forEach((ws2) => {
      if (ws2.readyState === WebSocket.OPEN) {
        ws2.send(message);
      }
    });
  }
};
var wsManager = new WebSocketManager();

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/profile/:userId", async (req, res) => {
    try {
      let profile = await storage.getUserProfile(req.params.userId);
      if (!profile) {
        profile = await storage.createUserProfile({
          userId: req.params.userId,
          balance: 1234.56,
          energy: 100,
          maxEnergy: 100,
          streak: 5,
          lastLogin: /* @__PURE__ */ new Date(),
          miningSpeed: 10,
          miningMultiplier: 1,
          lastEnergyRefill: /* @__PURE__ */ new Date(),
          totalMined: 1234.56
        });
        const defaultAchievements = [
          {
            userId: req.params.userId,
            achievementKey: "daily_login",
            title: "Daily Login",
            description: "Log in to the app daily",
            reward: 100,
            isCompleted: false,
            progress: 1,
            target: 1
          },
          {
            userId: req.params.userId,
            achievementKey: "mine_coins",
            title: "Mine 1000 Coins",
            description: "Mine a total of 1000 CASET coins",
            reward: 500,
            isCompleted: false,
            progress: 234,
            target: 1e3
          },
          {
            userId: req.params.userId,
            achievementKey: "invite_friends",
            title: "Invite 5 Friends",
            description: "Invite 5 friends to join PingCaset",
            reward: 1e3,
            isCompleted: false,
            progress: 0,
            target: 5
          },
          {
            userId: req.params.userId,
            achievementKey: "play_games",
            title: "Play 10 Games",
            description: "Play mini-games 10 times",
            reward: 250,
            isCompleted: false,
            progress: 3,
            target: 10
          }
        ];
        for (const achievement of defaultAchievements) {
          await storage.createAchievement(achievement);
        }
      }
      const now = /* @__PURE__ */ new Date();
      const lastRefill = new Date(profile.lastEnergyRefill);
      const minutesPassed = Math.floor((now.getTime() - lastRefill.getTime()) / 6e4);
      const energyUnitsToAdd = Math.floor(minutesPassed / 5);
      if (energyUnitsToAdd > 0 && profile.energy < profile.maxEnergy) {
        const actualEnergyToAdd = Math.min(energyUnitsToAdd, profile.maxEnergy - profile.energy);
        const minutesToAdvance = energyUnitsToAdd * 5;
        profile = await storage.updateUserProfile(req.params.userId, {
          energy: profile.energy + actualEnergyToAdd,
          lastEnergyRefill: new Date(lastRefill.getTime() + minutesToAdvance * 6e4)
        }) || profile;
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });
  app2.get("/api/spin/can-spin/:userId", async (req, res) => {
    try {
      const lastSpin = await storage.getLastSpinRecord(req.params.userId);
      if (!lastSpin) {
        return res.json({ canSpin: true });
      }
      const now = /* @__PURE__ */ new Date();
      const lastSpinDate = new Date(lastSpin.spinDate);
      const hoursSinceLastSpin = (now.getTime() - lastSpinDate.getTime()) / (1e3 * 60 * 60);
      const canSpin = hoursSinceLastSpin >= 24;
      const nextSpinTime = canSpin ? void 0 : new Date(lastSpinDate.getTime() + 24 * 60 * 60 * 1e3).toLocaleString();
      res.json({ canSpin, nextSpinTime });
    } catch (error) {
      res.status(500).json({ error: "Failed to check spin status" });
    }
  });
  app2.post("/api/spin/:userId", async (req, res) => {
    try {
      const profile = await storage.getUserProfile(req.params.userId);
      if (!profile || profile.energy < 15) {
        return res.status(400).json({ error: "Not enough energy. Need 15 energy to spin." });
      }
      const lastSpin = await storage.getLastSpinRecord(req.params.userId);
      if (lastSpin) {
        const now = /* @__PURE__ */ new Date();
        const lastSpinDate = new Date(lastSpin.spinDate);
        const hoursSinceLastSpin = (now.getTime() - lastSpinDate.getTime()) / (1e3 * 60 * 60);
        if (hoursSinceLastSpin < 24) {
          return res.status(400).json({ error: "Can only spin once per day" });
        }
      }
      const rewardOptions = [
        { value: 0, weight: 20, label: "Unlucky" },
        { value: 30, weight: 30, label: "30" },
        { value: 60, weight: 30, label: "60" },
        { value: 100, weight: 12, label: "100" },
        { value: 400, weight: 6, label: "400" },
        { value: 1e3, weight: 2, label: "1000" }
      ];
      const totalWeight = rewardOptions.reduce((sum, opt) => sum + opt.weight, 0);
      let random = Math.random() * totalWeight;
      let reward = 0;
      for (const option of rewardOptions) {
        random -= option.weight;
        if (random <= 0) {
          reward = option.value;
          break;
        }
      }
      await storage.createSpinRecord({
        userId: req.params.userId,
        reward
      });
      const updatedProfile = await storage.updateUserProfile(req.params.userId, {
        balance: profile.balance + reward,
        energy: profile.energy - 15
      });
      await storage.createTransaction({
        userId: req.params.userId,
        amount: reward,
        type: "spin_wheel",
        description: "Spin wheel reward"
      });
      res.json({ reward });
      wsManager.broadcast(req.params.userId, "profile_updated", updatedProfile);
    } catch (error) {
      res.status(500).json({ error: "Failed to spin wheel" });
    }
  });
  app2.get("/api/scratch-cards/:userId", async (req, res) => {
    try {
      const cards = await storage.getScratchCards(req.params.userId);
      res.json(cards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scratch cards" });
    }
  });
  app2.post("/api/scratch-card/new/:userId", async (req, res) => {
    try {
      const profile = await storage.getUserProfile(req.params.userId);
      if (!profile || profile.energy < 10) {
        return res.status(400).json({ error: "Not enough energy" });
      }
      const rewards = [25, 50, 100, 150, 200, 500];
      const reward = rewards[Math.floor(Math.random() * rewards.length)];
      const card = await storage.createScratchCard({
        userId: req.params.userId,
        reward,
        isScratched: false,
        cardType: "basic"
      });
      const updatedProfile = await storage.updateUserProfile(req.params.userId, {
        energy: profile.energy - 10
      });
      res.json(card);
      wsManager.broadcast(req.params.userId, "profile_updated", updatedProfile);
    } catch (error) {
      res.status(500).json({ error: "Failed to create scratch card" });
    }
  });
  app2.post("/api/scratch-card/:cardId", async (req, res) => {
    try {
      const card = await storage.getScratchCard(req.params.cardId);
      if (!card || card.isScratched) {
        return res.status(400).json({ error: "Card not found or already scratched" });
      }
      const profile = await storage.getUserProfile(card.userId);
      if (!profile || profile.energy < 5) {
        return res.status(400).json({ error: "Not enough energy. Need 5 energy to scratch." });
      }
      const scratchedCard = await storage.scratchCard(req.params.cardId);
      if (!scratchedCard) {
        return res.status(400).json({ error: "Failed to scratch card" });
      }
      const updatedProfile = await storage.updateUserProfile(card.userId, {
        balance: profile.balance + scratchedCard.reward,
        energy: profile.energy - 5
      });
      await storage.createTransaction({
        userId: card.userId,
        amount: scratchedCard.reward,
        type: "scratch_card",
        description: "Scratch card reward"
      });
      res.json(scratchedCard);
      wsManager.broadcast(card.userId, "profile_updated", updatedProfile);
    } catch (error) {
      res.status(500).json({ error: "Failed to scratch card" });
    }
  });
  app2.get("/api/achievements/:userId", async (req, res) => {
    try {
      const achievements2 = await storage.getAchievements(req.params.userId);
      res.json(achievements2);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });
  app2.post("/api/achievement/:achievementId/claim", async (req, res) => {
    try {
      const achievement = await storage.updateAchievement(req.params.achievementId, {
        isCompleted: true,
        completedAt: /* @__PURE__ */ new Date()
      });
      if (!achievement) {
        return res.status(404).json({ error: "Achievement not found" });
      }
      const profile = await storage.getUserProfile(achievement.userId);
      if (profile) {
        const updatedProfile = await storage.updateUserProfile(achievement.userId, {
          balance: profile.balance + achievement.reward
        });
        await storage.createTransaction({
          userId: achievement.userId,
          amount: achievement.reward,
          type: "achievement",
          description: `Achievement claimed: ${achievement.title}`
        });
        wsManager.broadcast(achievement.userId, "achievement_claimed", { achievement, profile: updatedProfile });
      }
      res.json(achievement);
    } catch (error) {
      res.status(500).json({ error: "Failed to claim achievement" });
    }
  });
  app2.get("/api/boosts/:userId", async (req, res) => {
    try {
      const boosts2 = await storage.getBoosts(req.params.userId);
      const now = /* @__PURE__ */ new Date();
      const activeBoosts = boosts2.filter((boost) => {
        if (!boost.isActive) return false;
        if (new Date(boost.expiresAt) <= now) {
          storage.deactivateBoost(boost.id);
          return false;
        }
        return true;
      });
      res.json(activeBoosts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch boosts" });
    }
  });
  app2.post("/api/boost/activate/:userId", async (req, res) => {
    try {
      const { boostType } = req.body;
      const profile = await storage.getUserProfile(req.params.userId);
      const boostConfig = {
        "2x_speed": { multiplier: 2, duration: 3600, cost: 100, energyCost: 20 },
        "3x_speed": { multiplier: 3, duration: 1800, cost: 200, energyCost: 30 },
        "5x_speed": { multiplier: 5, duration: 900, cost: 500, energyCost: 50 }
      };
      const config = boostConfig[boostType];
      if (!config) {
        return res.status(400).json({ error: "Invalid boost type" });
      }
      if (!profile || profile.balance < config.cost) {
        return res.status(400).json({ error: "Insufficient balance" });
      }
      if (profile.energy < config.energyCost) {
        return res.status(400).json({ error: `Not enough energy. Need ${config.energyCost} energy to activate this boost.` });
      }
      const boost = await storage.createBoost({
        userId: req.params.userId,
        boostType,
        multiplier: config.multiplier,
        duration: config.duration,
        expiresAt: new Date(Date.now() + config.duration * 1e3),
        isActive: true
      });
      const updatedProfile = await storage.updateUserProfile(req.params.userId, {
        balance: profile.balance - config.cost,
        energy: profile.energy - config.energyCost,
        miningMultiplier: profile.miningMultiplier * config.multiplier
      });
      await storage.createTransaction({
        userId: req.params.userId,
        amount: -config.cost,
        type: "boost_purchase",
        description: `Activated ${boostType} boost`
      });
      res.json(boost);
      wsManager.broadcast(req.params.userId, "boost_activated", { boost, profile: updatedProfile });
    } catch (error) {
      res.status(500).json({ error: "Failed to activate boost" });
    }
  });
  app2.get("/api/mining/:userId", async (req, res) => {
    try {
      const session = await storage.getMiningSession(req.params.userId);
      res.json(session || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch mining session" });
    }
  });
  app2.post("/api/mining/start/:userId", async (req, res) => {
    try {
      const profile = await storage.getUserProfile(req.params.userId);
      if (!profile) {
        return res.status(404).json({ error: "User not found" });
      }
      const existingSession = await storage.getMiningSession(req.params.userId);
      if (existingSession) {
        return res.status(400).json({ error: "Mining session already active" });
      }
      const now = /* @__PURE__ */ new Date();
      const endsAt = new Date(now.getTime() + 6 * 60 * 60 * 1e3);
      const session = await storage.createMiningSession({
        userId: req.params.userId,
        endsAt,
        coinsPerHour: profile.miningSpeed * profile.miningMultiplier,
        isActive: true
      });
      res.json(session);
      wsManager.broadcast(req.params.userId, "mining_started", session);
    } catch (error) {
      res.status(500).json({ error: "Failed to start mining" });
    }
  });
  app2.post("/api/mining/claim/:userId", async (req, res) => {
    try {
      const session = await storage.getMiningSession(req.params.userId);
      if (!session) {
        return res.status(404).json({ error: "No active mining session" });
      }
      const now = /* @__PURE__ */ new Date();
      const startedAt = new Date(session.startedAt);
      const hoursElapsed = Math.min(6, (now.getTime() - startedAt.getTime()) / (1e3 * 60 * 60));
      const coinsEarned = hoursElapsed * session.coinsPerHour;
      const profile = await storage.getUserProfile(req.params.userId);
      if (!profile) {
        return res.status(404).json({ error: "User not found" });
      }
      await storage.updateMiningSession(session.id, { isActive: false });
      const updatedProfile = await storage.updateUserProfile(req.params.userId, {
        balance: profile.balance + coinsEarned,
        totalMined: profile.totalMined + coinsEarned
      });
      await storage.createTransaction({
        userId: req.params.userId,
        amount: coinsEarned,
        type: "mining",
        description: "Mining reward claimed"
      });
      res.json({ coinsEarned, profile: updatedProfile });
      wsManager.broadcast(req.params.userId, "mining_claimed", { coinsEarned, profile: updatedProfile });
    } catch (error) {
      res.status(500).json({ error: "Failed to claim mining" });
    }
  });
  app2.get("/api/transactions/:userId", async (req, res) => {
    try {
      const transactions2 = await storage.getTransactions(req.params.userId);
      res.json(transactions2);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });
  app2.get("/api/referrals/:userId", async (req, res) => {
    try {
      const referrals2 = await storage.getReferrals(req.params.userId);
      res.json(referrals2);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch referrals" });
    }
  });
  app2.post("/api/referrals/create/:userId", async (req, res) => {
    try {
      const { referralCode } = req.body;
      const profile = await storage.getUserProfile(req.params.userId);
      if (!profile) {
        return res.status(404).json({ error: "User not found" });
      }
      const referral = await storage.createReferral({
        referrerId: req.params.userId,
        referredId: "",
        referralCode,
        rewardClaimed: false
      });
      res.json(referral);
    } catch (error) {
      res.status(500).json({ error: "Failed to create referral" });
    }
  });
  app2.get("/api/leaderboard", async (req, res) => {
    try {
      res.json([]);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
  });
  app2.put("/api/user/:userId", async (req, res) => {
    try {
      const { username, country, avatar } = req.body;
      const updates = {};
      if (username) updates.username = username;
      if (country) updates.country = country;
      if (avatar) updates.avatar = avatar;
      const user = await storage.updateUser(req.params.userId, updates);
      res.json(user);
      wsManager.broadcast(req.params.userId, "user_updated", user);
    } catch (error) {
      res.status(500).json({ error: "Failed to update user" });
    }
  });
  app2.get("/api/user/:userId", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.userId);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/background-jobs.ts
var BackgroundJobManager = class {
  intervals = [];
  start() {
    const energyRefillJob = setInterval(async () => {
      try {
        await this.refillAllEnergy();
      } catch (error) {
        console.error("Energy refill job error:", error);
      }
    }, 60 * 1e3);
    const miningProgressJob = setInterval(async () => {
      try {
        await this.updateAllMiningSessions();
      } catch (error) {
        console.error("Mining progress job error:", error);
      }
    }, 10 * 1e3);
    this.intervals.push(energyRefillJob, miningProgressJob);
    console.log("Background jobs started");
  }
  stop() {
    this.intervals.forEach((interval) => clearInterval(interval));
    this.intervals = [];
    console.log("Background jobs stopped");
  }
  async refillAllEnergy() {
  }
  async updateAllMiningSessions() {
  }
  async processEnergyForUser(userId) {
    try {
      const profile = await storage.getUserProfile(userId);
      if (!profile) return;
      if (profile.energy >= profile.maxEnergy) return;
      const now = /* @__PURE__ */ new Date();
      const lastRefill = new Date(profile.lastEnergyRefill);
      const minutesPassed = Math.floor((now.getTime() - lastRefill.getTime()) / 6e4);
      const energyUnitsToAdd = Math.floor(minutesPassed / 5);
      if (energyUnitsToAdd > 0) {
        const actualEnergyToAdd = Math.min(energyUnitsToAdd, profile.maxEnergy - profile.energy);
        const minutesToAdvance = energyUnitsToAdd * 5;
        const updatedProfile = await storage.updateUserProfile(userId, {
          energy: profile.energy + actualEnergyToAdd,
          lastEnergyRefill: new Date(lastRefill.getTime() + minutesToAdvance * 6e4)
        });
        if (updatedProfile) {
          wsManager.broadcast(userId, "profile_updated", updatedProfile);
        }
      }
    } catch (error) {
      console.error(`Error processing energy for user ${userId}:`, error);
    }
  }
  async processMiningForUser(userId) {
    try {
      const session = await storage.getMiningSession(userId);
      if (!session || !session.isActive) return;
      const now = /* @__PURE__ */ new Date();
      const startedAt = new Date(session.startedAt);
      const endsAt = new Date(session.endsAt);
      if (now >= endsAt) {
        const hoursElapsed = 6;
        const coinsEarned = hoursElapsed * session.coinsPerHour;
        const profile = await storage.getUserProfile(userId);
        if (!profile) return;
        await storage.updateMiningSession(session.id, { isActive: false });
        const updatedProfile = await storage.updateUserProfile(userId, {
          balance: profile.balance + coinsEarned,
          totalMined: profile.totalMined + coinsEarned
        });
        await storage.createTransaction({
          userId,
          amount: coinsEarned,
          type: "mining_auto",
          description: "Auto-claimed mining reward"
        });
        if (updatedProfile) {
          wsManager.broadcast(userId, "mining_auto_claimed", {
            coinsEarned,
            profile: updatedProfile,
            session
          });
        }
      } else {
        const hoursElapsed = (now.getTime() - startedAt.getTime()) / (1e3 * 60 * 60);
        const currentCoins = hoursElapsed * session.coinsPerHour;
        const progress = Math.min(hoursElapsed / 6 * 100, 100);
        wsManager.broadcast(userId, "mining_progress", {
          progress,
          currentCoins,
          session
        });
      }
    } catch (error) {
      console.error(`Error processing mining for user ${userId}:`, error);
    }
  }
};
var backgroundJobManager = new BackgroundJobManager();

// server/index.ts
var app = express2();
app.use(express2.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  wsManager.initialize(server);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
    backgroundJobManager.start();
  });
})();
