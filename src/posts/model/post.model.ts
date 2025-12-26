import { DataTypes } from "sequelize";
import { Column, Model, Table } from "sequelize-typescript";


@Table({ tableName: 'posts', timestamps: true })
export class PostModel extends Model {
    @Column({ type: DataTypes.STRING, defaultValue: DataTypes.UUIDV4, primaryKey: true })
    declare id: string
    @Column({ type: DataTypes.STRING, allowNull: true })
    declare title: string
    @Column({ type: DataTypes.STRING, allowNull: true })
    declare description: string
}