const { Client, GatewayIntentBits, ActionRowBuilder, StringSelectMenuBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, InteractionType } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const TOKEN = process.env.TOKEN;

let ips = {};

client.once("ready", () => {
  console.log(`Logado como ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {

  if (interaction.isChatInputCommand()) {
    if (interaction.commandName === "painel") {

      const menu = new StringSelectMenuBuilder()
        .setCustomId("menu")
        .setPlaceholder("Selecione uma opção...")
        .addOptions([
          {
            label: "Registrar seu IP",
            description: "Registre seu IPv4",
            value: "registrar"
          }
        ]);

      const row = new ActionRowBuilder().addComponents(menu);

      await interaction.reply({
        content: "Selecione uma opção abaixo:",
        components: [row]
      });
    }
  }

  if (interaction.isStringSelectMenu()) {
    if (interaction.values[0] === "registrar") {

      const modal = new ModalBuilder()
        .setCustomId("modal_ip")
        .setTitle("Registrar IPv4");

      const ipInput = new TextInputBuilder()
        .setCustomId("ip")
        .setLabel("Digite seu IP")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const row = new ActionRowBuilder().addComponents(ipInput);
      modal.addComponents(row);

      await interaction.showModal(modal);
    }
  }

  if (interaction.type === InteractionType.ModalSubmit) {
    if (interaction.customId === "modal_ip") {

      const ip = interaction.fields.getTextInputValue("ip");

      ips[interaction.user.id] = ip;

      await interaction.reply({
        content: `IP registrado: ${ip}`,
        ephemeral: true
      });
    }
  }

});

client.login(TOKEN);
