import { join } from "node:path";
import { JsonDatabase } from "../../../database/JsonDatabase.js";
import { Team } from "../entities/Team.js";

export class TeamRepository {
  private readonly database = new JsonDatabase<Team[]>(
    join(process.cwd(), "src", "database", "teams.json"),
    []
  );

  async findAll(): Promise<Team[]> {
    const teams = await this.database.read();
    return teams.map((team) => new Team(team));
  }

  async findById(id: string): Promise<Team | undefined> {
    return (await this.findAll()).find((team) => team.id === id);
  }

  async findByName(name: string): Promise<Team | undefined> {
    return (await this.findAll()).find((team) => team.name.toLowerCase() === name.trim().toLowerCase());
  }

  async findBySlug(slug: string): Promise<Team | undefined> {
    return (await this.findAll()).find((team) => team.slug === slug);
  }

  async save(team: Team): Promise<Team> {
    const teams = await this.findAll();
    teams.push(team);
    await this.database.write(teams);
    return team;
  }

  async update(team: Team): Promise<Team> {
    const teams = await this.findAll();
    await this.database.write(teams.map((item) => (item.id === team.id ? team : item)));
    return team;
  }

  async delete(id: string): Promise<void> {
    const teams = await this.findAll();
    await this.database.write(teams.filter((team) => team.id !== id));
  }
}
