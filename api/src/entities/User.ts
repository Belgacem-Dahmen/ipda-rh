import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ nullable: true })
  name!: string;

  @Column({ nullable: true })
  surname!: string;

  @Column({ unique: true, nullable: true })
  matricule!: number; // 🔢 employee ID

  @Column({ nullable: true })
  service!: string; // 🏢 department

  @Column({ nullable: true })
  equipe!: string; // 👥 team

  @Column({ default: "user" })
  role!: string; // 🎭 user role (admin, manager, etc.)
}
