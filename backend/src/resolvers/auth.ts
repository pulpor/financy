import bcrypt from "bcryptjs";
import { generateToken } from "../lib/jwt.js";
import { Context } from "../types/index.js";

async function createMockData(ctx: Context, userId: string) {
  // Criar categorias
  const alimentacao = await ctx.prisma.category.create({
    data: {
      title: "Alimentação",
      description: "Restaurantes, delivery e refeições",
      icon: "utensils",
      color: "blue",
      userId,
    },
  });

  const entretenimento = await ctx.prisma.category.create({
    data: {
      title: "Entretenimento",
      description: "Cinema, jogos e lazer",
      icon: "gift",
      color: "pink",
      userId,
    },
  });

  const investimento = await ctx.prisma.category.create({
    data: {
      title: "Investimento",
      description: "Aplicações e retornos financeiros",
      icon: "piggy-bank",
      color: "green",
      userId,
    },
  });

  const mercado = await ctx.prisma.category.create({
    data: {
      title: "Mercado",
      description: "Compras de supermercado e mantimentos",
      icon: "shopping-cart",
      color: "orange",
      userId,
    },
  });

  const salario = await ctx.prisma.category.create({
    data: {
      title: "Salário",
      description: "Renda mensal e bonificações",
      icon: "wallet",
      color: "green",
      userId,
    },
  });

  const saude = await ctx.prisma.category.create({
    data: {
      title: "Saúde",
      description: "Medicamentos, consultas e exames",
      icon: "heart-pulse",
      color: "red",
      userId,
    },
  });

  const transporte = await ctx.prisma.category.create({
    data: {
      title: "Transporte",
      description: "Gasolina, transporte público e viagens",
      icon: "car-front",
      color: "purple",
      userId,
    },
  });

  const utilidades = await ctx.prisma.category.create({
    data: {
      title: "Utilidades",
      description: "Energia, água, internet e telefone",
      icon: "house",
      color: "yellow",
      userId,
    },
  });

  // Criar transações
  const transactions = [
    // Salário (3 itens - receitas)
    { description: "Pagamento de Salário", value: 4250.00, type: "income", categoryId: salario.id, date: new Date("2025-12-01") },
    { description: "Bônus de Performance", value: 1500.00, type: "income", categoryId: salario.id, date: new Date("2025-11-15") },
    { description: "Freelance Projeto Web", value: 800.00, type: "income", categoryId: salario.id, date: new Date("2025-11-20") },

    // Investimento (1 item - receita)
    { description: "Retorno de Investimento", value: 340.25, type: "income", categoryId: investimento.id, date: new Date("2025-11-26") },

    // Alimentação (12 itens - despesas)
    { description: "Jantar no Restaurante", value: 89.50, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-30") },
    { description: "Delivery Pizza", value: 65.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-28") },
    { description: "Café da Manhã", value: 28.90, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-27") },
    { description: "Almoço Executivo", value: 45.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-25") },
    { description: "Lanche da Tarde", value: 22.50, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-24") },
    { description: "Delivery Japonês", value: 98.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-22") },
    { description: "Padaria", value: 35.40, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-21") },
    { description: "Restaurante Italiano", value: 120.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-18") },
    { description: "Açaí", value: 18.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-16") },
    { description: "Delivery Burger", value: 52.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-14") },
    { description: "Cafeteria", value: 31.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-12") },
    { description: "Jantar Família", value: 87.00, type: "expense", categoryId: alimentacao.id, date: new Date("2025-11-10") },

    // Transporte (8 itens - despesas)
    { description: "Posto de Gasolina", value: 100.00, type: "expense", categoryId: transporte.id, date: new Date("2025-11-29") },
    { description: "Uber para Reunião", value: 35.50, type: "expense", categoryId: transporte.id, date: new Date("2025-11-26") },
    { description: "Combustível", value: 95.00, type: "expense", categoryId: transporte.id, date: new Date("2025-11-23") },
    { description: "Estacionamento Shopping", value: 18.00, type: "expense", categoryId: transporte.id, date: new Date("2025-11-20") },
    { description: "Uber para Aeroporto", value: 68.00, type: "expense", categoryId: transporte.id, date: new Date("2025-11-17") },
    { description: "99 Pop", value: 22.00, type: "expense", categoryId: transporte.id, date: new Date("2025-11-15") },
    { description: "Combustível", value: 92.00, type: "expense", categoryId: transporte.id, date: new Date("2025-11-11") },
    { description: "Manutenção Carro", value: 155.00, type: "expense", categoryId: transporte.id, date: new Date("2025-11-08") },

    // Mercado (3 itens - despesas)
    { description: "Compras no Mercado", value: 156.80, type: "expense", categoryId: mercado.id, date: new Date("2025-11-28") },
    { description: "Feira Orgânica", value: 78.95, type: "expense", categoryId: mercado.id, date: new Date("2025-11-19") },
    { description: "Supermercado Mensal", value: 263.00, type: "expense", categoryId: mercado.id, date: new Date("2025-11-05") },

    // Entretenimento (2 itens - despesas)
    { description: "Cinema com Amigos", value: 98.00, type: "expense", categoryId: entretenimento.id, date: new Date("2025-11-24") },
    { description: "Streaming Netflix", value: 55.90, type: "expense", categoryId: entretenimento.id, date: new Date("2025-11-15") },

    // Utilidades (7 itens - despesas)
    { description: "Conta de Luz", value: 128.50, type: "expense", categoryId: utilidades.id, date: new Date("2025-11-25") },
    { description: "Internet Fibra", value: 99.90, type: "expense", categoryId: utilidades.id, date: new Date("2025-11-22") },
    { description: "Conta de Água", value: 78.40, type: "expense", categoryId: utilidades.id, date: new Date("2025-11-20") },
    { description: "Celular Plano", value: 89.90, type: "expense", categoryId: utilidades.id, date: new Date("2025-11-18") },
    { description: "Condomínio", value: 450.00, type: "expense", categoryId: utilidades.id, date: new Date("2025-11-10") },
    { description: "Gás de Cozinha", value: 120.00, type: "expense", categoryId: utilidades.id, date: new Date("2025-11-12") },
    { description: "TV por Assinatura", value: 129.90, type: "expense", categoryId: utilidades.id, date: new Date("2025-11-08") },
  ];

  for (const transaction of transactions) {
    await ctx.prisma.transaction.create({
      data: {
        ...transaction,
        userId,
      },
    });
  }
}

export const authResolvers = {
  Mutation: {
    async register(_: any, args: { email: string; password: string; name: string }, ctx: Context) {
      const existingUser = await ctx.prisma.user.findUnique({
        where: { email: args.email },
      });

      if (existingUser) {
        throw new Error("User already exists");
      }

      const hashedPassword = await bcrypt.hash(args.password, 10);

      const user = await ctx.prisma.user.create({
        data: {
          email: args.email,
          password: hashedPassword,
          name: args.name,
        },
      });

      // Criar dados mock para conta teste
      if (args.email === "conta@teste.com") {
        await createMockData(ctx, user.id);
      }

      const token = generateToken(user.id);

      return {
        token,
        user,
      };
    },

    async login(_: any, args: { email: string; password: string }, ctx: Context) {
      const user = await ctx.prisma.user.findUnique({
        where: { email: args.email },
      });

      if (!user) {
        throw new Error("Invalid credentials");
      }

      const passwordMatch = await bcrypt.compare(args.password, user.password);

      if (!passwordMatch) {
        throw new Error("Invalid credentials");
      }

      const token = generateToken(user.id);

      return {
        token,
        user,
      };
    },

    logout(_: any, __: any, ctx: Context) {
      return true;
    },
  },
};
