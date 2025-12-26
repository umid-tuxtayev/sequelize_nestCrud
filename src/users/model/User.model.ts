import { DataTypes } from "sequelize";
import { Column, Model, Table } from "sequelize-typescript";


@Table({ tableName: 'users', timestamps: true })

export class UserModel extends Model {
    @Column({ type: DataTypes.STRING, defaultValue: DataTypes.UUIDV4, primaryKey:true })
    declare id: string
    @Column({ type: DataTypes.STRING, allowNull: false })
    declare firstname: string
    @Column({ type: DataTypes.STRING, allowNull: false })
    declare lastname: string
    @Column({ type: DataTypes.INTEGER, allowNull: false })
    declare age: number
}