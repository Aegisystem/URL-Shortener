import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity()
export class Url {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    urlCode: string;

    @Column()
    originalUrl: string;

    @Column()
    shortUrl: string;
    
    @Column({ default: 0 })
    visitCount: number;


}